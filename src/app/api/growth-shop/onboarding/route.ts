import { cookies } from "next/headers";
import { getService } from "@/lib/growth-shop/catalog";
import { getDb, getPaidSession, SESSION_COOKIE } from "@/lib/growth-shop/config";
import { n8nReady, sendOnboarding, sendToN8n } from "@/lib/growth-shop/notify";

export const maxDuration = 60;

export async function POST(request: Request) {
  const session = await getPaidSession((await cookies()).get(SESSION_COOKIE)?.value);
  const service = getService(session?.metadata?.service ?? "");
  if (!session || !service) return Response.json({ error: "We couldn't find your order. Open the link in your confirmation email and try again." }, { status: 403 });

  const body = await request.json().catch(() => null);
  const answers: Record<string, string> = {};
  for (const q of service.questions) {
    const value = typeof body?.answers?.[q.id] === "string" ? body.answers[q.id].trim().slice(0, 5000) : "";
    if (q.required && !value) return Response.json({ error: `Please answer: ${q.label}` }, { status: 400 });
    if (value && q.options && !q.options.includes(value)) return Response.json({ error: `Please choose an option for: ${q.label}` }, { status: 400 });
    if (value) answers[q.id] = value;
  }

  const db = getDb();
  const { error } = await db.from("growth_shop_onboarding").insert({ stripe_session_id: session.id, service_slug: service.slug, answers });
  if (error?.code === "23505") return Response.json({ ok: true, already: true });
  if (error) {
    console.error("growth-shop: could not save questionnaire", session.id, error);
    return Response.json({ error: "We couldn't save your answers. Please try again, or email hello@braganda.co.uk." }, { status: 500 });
  }

  // The answers are saved. A failed notification is logged but never shown to the customer as an error.
  const email = session.customer_details?.email;
  if (email) await sendOnboarding(session.id, email, service, answers);
  if (n8nReady()) {
    await sendToN8n("onboarding.completed", { stripe_session_id: session.id, service_slug: service.slug, email, answers }).catch((e) => console.error("growth-shop: n8n onboarding event failed", session.id, e));
  }
  return Response.json({ ok: true });
}
