import { getService, gbp, TERMS_VERSION } from "@/lib/growth-shop/catalog";
import { baseUrl, getStripe, shopMode } from "@/lib/growth-shop/config";

const UTM = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"];

export async function POST(request: Request) {
  if (shopMode() === "off") return Response.json({ error: "Online checkout isn't open yet. Please contact us to order." }, { status: 503 });

  const body = await request.json().catch(() => null);
  const service = typeof body?.service === "string" ? getService(body.service) : undefined;
  if (!service) return Response.json({ error: "We couldn't find that service. Please refresh and try again." }, { status: 400 });

  // The price always comes from the catalogue. Anything the browser sends about price is ignored.
  const metadata: Record<string, string> = { source: "growth-shop", service: service.slug, price_total: String(service.price), pay_now: String(service.payNow), terms_version: TERMS_VERSION };
  for (const k of UTM) if (typeof body.utm?.[k] === "string") metadata[k] = body.utm[k].slice(0, 200);

  const deposit = service.payNow < service.price;
  try {
    const session = await getStripe().checkout.sessions.create({
      mode: "payment",
      line_items: [{
        quantity: 1,
        price_data: {
          currency: "gbp",
          unit_amount: service.payNow * 100,
          product_data: {
            name: deposit ? `${service.name}: first payment` : service.name,
            description: deposit ? `First payment of ${gbp(service.payNow)}. The remaining ${gbp(service.price - service.payNow)} is invoiced on completion.` : service.outcome,
          },
        },
      }],
      customer_creation: "always",
      phone_number_collection: { enabled: true },
      allow_promotion_codes: true,
      custom_fields: [
        { key: "business", label: { type: "custom", custom: "Business name" }, type: "text" },
        { key: "website", label: { type: "custom", custom: "Website" }, type: "text", optional: true },
      ],
      custom_text: { submit: { message: `By paying, you confirm you are buying for a business and agree to our [terms](${baseUrl}/growth-shop/terms).` } },
      metadata,
      payment_intent_data: { metadata, description: `Growth Shop: ${service.name}` },
      success_url: `${baseUrl}/api/growth-shop/return?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${baseUrl}/growth-shop/${service.slug}`,
    });
    return Response.json({ url: session.url });
  } catch (e) {
    console.error("growth-shop: checkout failed", e);
    return Response.json({ error: "Checkout couldn't start. Please try again in a moment." }, { status: 502 });
  }
}
