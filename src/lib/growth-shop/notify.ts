import { createHmac } from "crypto";
import { Resend } from "resend";
import { CONTACT_EMAIL, gbp, type Service } from "./catalog";
import { baseUrl, env } from "./config";

export type Order = {
  stripe_session_id: string;
  service_slug: string;
  email: string;
  name: string | null;
  phone: string | null;
  business_name: string | null;
  website: string | null;
  amount_total: number;
  balance_due: number;
  mode: string;
  attribution: Record<string, string>;
};

const esc = (s: unknown) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
const oneLine = (s: string) => s.replace(/[\r\n]+/g, " ").slice(0, 120);
const pounds = (pence: number) => gbp(pence / 100);
export const orderLink = (sessionId: string) => `${baseUrl}/api/growth-shop/return?session_id=${encodeURIComponent(sessionId)}`;

const p = (html: string) => `<p style="margin:0 0 16px;font-size:16px;line-height:1.6;color:#1B1B1B">${html}</p>`;
const shell = (title: string, body: string) => `<!doctype html><html lang="en"><body style="margin:0;background:#F3F3F3;padding:24px 12px;font-family:Inter,Arial,sans-serif">
<div style="max-width:560px;margin:0 auto;background:#fff;border-top:4px solid #B12500;padding:32px">
<p style="margin:0 0 24px;font-weight:700;font-size:18px;text-transform:uppercase;color:#1B1B1B">Braganda</p>
<h1 style="margin:0 0 20px;font-size:26px;line-height:1.2;color:#1B1B1B">${title}</h1>${body}
</div></body></html>`;
const table = (rows: [string, unknown][]) =>
  `<table style="width:100%;border-collapse:collapse;margin:0 0 24px">${rows
    .filter(([, val]) => val)
    .map(([k, val]) => `<tr><td style="padding:10px 12px 10px 0;border-bottom:1px solid #E5E5E5;vertical-align:top;width:38%;font-size:14px;color:#5E5E5E">${esc(k)}</td><td style="padding:10px 0;border-bottom:1px solid #E5E5E5;font-size:14px;color:#1B1B1B">${esc(val).replace(/\n/g, "<br>")}</td></tr>`)
    .join("")}</table>`;

async function send(to: string, subject: string, html: string, key: string, replyTo: string) {
  // The Resend SDK returns errors instead of throwing them.
  const { error } = await new Resend(env.resendKey).emails.send({ from: env.fromEmail, to, subject: oneLine(subject), html, replyTo }, { idempotencyKey: key });
  if (error) throw new Error(`Resend: ${error.message}`);
}

const test = (o: Order) => (o.mode === "test" ? "[TEST] " : "");

export const sendConfirmation = (o: Order, s: Service) =>
  send(
    o.email,
    `${test(o)}Your order: ${s.name}`,
    shell(
      "Thank you. Your order is confirmed.",
      p(`Hi${o.name ? ` ${esc(o.name.split(" ")[0])}` : ""}, we have received your payment. The next step is a short questionnaire, so we can start work.`) +
        table([["Service", s.name], ["Paid today", pounds(o.amount_total)], ["Due on completion", o.balance_due ? pounds(o.balance_due) : ""], ["Delivery", `${s.delivery} ${s.deliveryNote}`]]) +
        `<p style="margin:0 0 24px"><a href="${orderLink(o.stripe_session_id)}" style="display:inline-block;background:#B12500;color:#fff;padding:14px 24px;font-weight:700;text-decoration:none">Complete your questionnaire</a></p>` +
        p("If you have already filled it in, there is nothing more to do. We will be in touch.") +
        p("Questions? Reply to this email.") +
        `<p style="margin:24px 0 0;font-size:13px;color:#5E5E5E">This link opens your order, so please don't forward it. <a href="${baseUrl}/growth-shop/terms" style="color:#B12500">Growth Shop terms</a></p>`,
    ),
    `gs-confirm-${o.stripe_session_id}`,
    CONTACT_EMAIL,
  );

export const notifyOwner = (o: Order, s: Service) =>
  send(
    CONTACT_EMAIL,
    `${test(o)}New sale: ${s.name} (${pounds(o.amount_total)})`,
    shell(
      "New Growth Shop sale",
      table([
        ["Service", s.name], ["Paid", pounds(o.amount_total)], ["Invoice on completion", o.balance_due ? pounds(o.balance_due) : ""],
        ["Name", o.name], ["Business", o.business_name], ["Email", o.email], ["Phone", o.phone], ["Website", o.website],
        ["Came from", Object.entries(o.attribution).map(([k, x]) => `${k}: ${x}`).join("\n")], ["Stripe session", o.stripe_session_id],
      ]) + p("The questionnaire will arrive in a separate email."),
    ),
    `gs-owner-${o.stripe_session_id}`,
    o.email,
  );

export async function sendOnboarding(sessionId: string, email: string, s: Service, answers: Record<string, string>) {
  const rows = s.questions.map((q): [string, string] => [q.label, answers[q.id] ?? ""]);
  const results = await Promise.allSettled([
    send(CONTACT_EMAIL, `Ready to start: ${s.name} for ${answers.business}`, shell("Questionnaire received", table([["Customer", email], ...rows])), `gs-onb-owner-${sessionId}`, email),
    send(email, `We have your answers: ${s.name}`, shell("Thank you. We have what we need to begin.", p(`We will check your answers and email you if anything is missing. Delivery is ${esc(s.delivery)} ${esc(s.deliveryNote)}.`) + p("Here is a copy of what you sent.") + table(rows)), `gs-onb-customer-${sessionId}`, CONTACT_EMAIL),
  ]);
  results.forEach((r) => r.status === "rejected" && console.error("growth-shop: onboarding email failed", sessionId, r.reason));
}

/** Adds the sale to the same Google Sheet that already receives contact form enquiries. */
export async function logToSheet(o: Order, s: Service) {
  const summary = `${test(o)}SALE ${pounds(o.amount_total)} paid${o.balance_due ? `, ${pounds(o.balance_due)} due on completion` : ""}. Stripe: ${o.stripe_session_id}`;
  const r = await fetch(env.sheetUrl, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify({ name: o.name ?? "", email: o.email, company: o.business_name ?? "", service: `Growth Shop: ${s.name}`, phone: o.phone ?? "", website: o.website ?? "", goals: "", message: summary, submittedAt: new Date().toISOString() }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!r.ok) throw new Error(`Google Sheet: ${r.status}`);
}

/** Signed with HMAC-SHA256 of the raw body, so n8n can reject anything that isn't from this site. */
export async function sendToN8n(event: "order.paid" | "onboarding.completed", data: unknown) {
  const body = JSON.stringify({ event, sent_at: new Date().toISOString(), data });
  const r = await fetch(env.n8nUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-Braganda-Signature": createHmac("sha256", env.n8nSecret).update(body).digest("hex") },
    body,
    signal: AbortSignal.timeout(10_000),
  });
  if (!r.ok) throw new Error(`n8n: ${r.status}`);
}
export const n8nReady = () => !!(env.n8nUrl && env.n8nSecret);
