# Growth Shop setup

Until every required setting is in place, the shop shows "Contact us to order" instead of taking payments. It never charges a customer it couldn't record and email.

## 1. Fix the domain

`www.braganda.co.uk` serves this site from Vercel. `braganda.co.uk` without www still serves the old Hostinger site, so `/growth-shop` is a 404 there.

1. Vercel > braganda-site > Settings > Domains: add `braganda.co.uk` and set it to redirect to `www.braganda.co.uk`.
2. Hostinger > DNS: replace the A records for `@` with the value Vercel shows. Remove any AAAA record for `@`. Leave MX and TXT records alone, because they run your email.

## 2. Supabase

SQL Editor > New query > paste `supabase/growth-shop.sql` > Run. Orders appear in `growth_shop_orders`, questionnaires in `growth_shop_onboarding`.

## 3. Resend

Add and verify `braganda.co.uk` under Domains. The contact form currently sends from Resend's shared test address, which can't email customers.

## 4. Stripe

Developers > Webhooks > Add endpoint:

- URL: `https://www.braganda.co.uk/api/growth-shop/webhook`
- Events: `checkout.session.completed` and `checkout.session.async_payment_succeeded`

You don't need to create products or payment links. Prices come from `src/lib/growth-shop/catalog.ts`.

If Braganda Lab uses the same Stripe account, its webhook also receives Growth Shop sales. This shop ignores Lab orders, but the Lab would save a stray row in its own `orders` table (no product access is granted). Either use a separate Stripe account, or make the Lab webhook skip sessions where `metadata.source` is `growth-shop`.

## 5. Vercel environment variables

| Name | Value | Needed |
| --- | --- | --- |
| `STRIPE_SECRET_KEY` | `sk_test_…` for Preview, `sk_live_…` for Production | Yes |
| `STRIPE_WEBHOOK_SECRET` | `whsec_…` from step 4 (test and live differ) | Yes |
| `GROWTH_SHOP_FROM_EMAIL` | `Braganda <orders@braganda.co.uk>` | Yes |
| `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `RESEND_API_KEY` | Used by the contact form. Check they are set | Yes |
| `GROWTH_SHOP_LIVE` | `true`, Production only. This opens the shop | Yes, last |
| `GOOGLE_SCRIPT_URL` | Used by the contact form. Adds each sale to the same sheet | Optional |
| `N8N_GROWTH_SHOP_WEBHOOK_URL`, `N8N_GROWTH_SHOP_SECRET` | Your n8n Webhook node URL, and a long random string | Optional |

Redeploy after changing any of these.

## 6. n8n (optional for launch)

Confirmation emails, sale alerts and the questionnaire don't depend on n8n. If connected, it receives a POST for two events:

- `order.paid`: customer, service, amount, balance due, campaign tags
- `onboarding.completed`: customer, service and all answers

`X-Braganda-Signature` is the HMAC-SHA256 (hex) of the raw request body, using your secret. Check it in the workflow before acting.

## 7. Google Tag Manager

The site sends these events to container `GTM-KLM47NLB`: `view_item_list`, `view_item`, `begin_checkout`, `purchase` and `onboarding_complete`.

Add one GA4 Event tag. Trigger: Custom Event, regex `view_item_list|view_item|begin_checkout|purchase|onboarding_complete`. Event name: `{{Event}}`. Tick "Send Ecommerce data" with Data Layer as the source. Then mark `purchase` as a key event in GA4.

## 8. Test, then open

1. On a Preview deployment with test keys, buy each service with card `4242 4242 4242 4242`. Preview needs its own test webhook endpoint pointing at the preview URL. If previews are behind Vercel login protection, Stripe can't reach them until you allow it.
2. Check the confirmation email, sale alert, Supabase row, sheet row and questionnaire.
3. Set the live keys and `GROWTH_SHOP_LIVE=true`, redeploy, buy one service with a real card and refund it.

## Day to day

- Change prices, scope or copy: `src/lib/growth-shop/catalog.ts`.
- Business Website Launch: send the £500 balance invoice yourself from Stripe. `balance_due` shows what is owed, in pence.
- Track work: change `status` in `growth_shop_orders`.
- Campaign links: `https://www.braganda.co.uk/growth-shop/landing-page?utm_source=linkedin&utm_medium=social&utm_campaign=january`
