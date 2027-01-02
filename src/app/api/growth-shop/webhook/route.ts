import type Stripe from "stripe";
import { getService, type Service } from "@/lib/growth-shop/catalog";
import { env, getDb, getStripe, shopMode } from "@/lib/growth-shop/config";
import { logToSheet, n8nReady, notifyOwner, sendConfirmation, sendToN8n, type Order } from "@/lib/growth-shop/notify";

export const maxDuration = 60;

export async function POST(request: Request) {
  if (shopMode() === "off") return Response.json({ error: "Not configured" }, { status: 503 });

  let event: Stripe.Event;
  try {
    event = getStripe().webhooks.constructEvent(await request.text(), request.headers.get("stripe-signature") ?? "", env.webhookSecret);
  } catch {
    return Response.json({ error: "Invalid signature" }, { status: 400 });
  }

  if (event.type !== "checkout.session.completed" && event.type !== "checkout.session.async_payment_succeeded") return Response.json({ received: true });
  const session = event.data.object;
  // Other Braganda products may share this Stripe account. Only handle our own orders.
  if (session.metadata?.source !== "growth-shop" || session.payment_status === "unpaid") return Response.json({ received: true, ignored: true });

  const service = getService(session.metadata.service ?? "");
  const email = session.customer_details?.email;
  try {
    if (!service || !email) throw new Error("unknown service or missing email");
    await fulfil(session, service, email, event.livemode);
  } catch (e) {
    console.error("growth-shop: fulfilment failed, Stripe will retry", session.id, e);
    return Response.json({ error: "Fulfilment failed" }, { status: 500 });
  }
  return Response.json({ received: true });
}

async function fulfil(session: Stripe.Checkout.Session, service: Service, email: string, live: boolean) {
  const db = getDb();
  const m = session.metadata ?? {};
  const field = (key: string) => session.custom_fields?.find((f) => f.key === key)?.text?.value ?? null;
  const order: Order = {
    stripe_session_id: session.id,
    service_slug: service.slug,
    email,
    name: session.customer_details?.name ?? null,
    phone: session.customer_details?.phone ?? null,
    business_name: field("business"),
    website: field("website"),
    amount_total: session.amount_total ?? 0,
    // Uses the price agreed at checkout, even if the catalogue has changed since.
    balance_due: (Number(m.price_total) - Number(m.pay_now)) * 100,
    mode: live ? "live" : "test",
    attribution: Object.fromEntries(Object.entries(m).filter(([k]) => k.startsWith("utm_"))),
  };

  // One row per Stripe session, however many times Stripe sends the event.
  const { error } = await db.from("growth_shop_orders").upsert(
    { ...order, stripe_payment_intent: typeof session.payment_intent === "string" ? session.payment_intent : null, terms_version: m.terms_version ?? null },
    { onConflict: "stripe_session_id", ignoreDuplicates: true },
  );
  if (error) throw error;

  // Each step claims its own timestamp first, so a retry only repeats steps that failed.
  const failures: unknown[] = [];
  const once = async (column: string, run: () => Promise<unknown>) => {
    const claim = await db.from("growth_shop_orders").update({ [column]: new Date().toISOString() }).eq("stripe_session_id", session.id).is(column, null).select("id");
    if (claim.error) return void failures.push(claim.error);
    if (!claim.data.length) return;
    try {
      await run();
    } catch (e) {
      failures.push(e);
      await db.from("growth_shop_orders").update({ [column]: null }).eq("stripe_session_id", session.id);
    }
  };

  await once("confirmation_sent_at", () => sendConfirmation(order, service));
  await once("owner_notified_at", () => notifyOwner(order, service));
  if (env.sheetUrl) await once("sheet_logged_at", () => logToSheet(order, service));
  if (n8nReady()) await once("n8n_notified_at", () => sendToN8n("order.paid", { ...order, service_name: service.name, delivery: service.delivery }));
  if (failures.length) throw new AggregateError(failures, failures.map(String).join("; "));
}
