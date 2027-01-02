import Stripe from "stripe";
import { createClient } from "@supabase/supabase-js";
import { SITE_URL } from "./catalog";

// Server only. Never import this from a client component.
const v = (k: string) => (process.env[k] ?? "").trim();

export const env = {
  stripeSecret: v("STRIPE_SECRET_KEY"),
  webhookSecret: v("STRIPE_WEBHOOK_SECRET"),
  supabaseUrl: v("SUPABASE_URL"),
  supabaseKey: v("SUPABASE_SERVICE_ROLE_KEY"),
  resendKey: v("RESEND_API_KEY"),
  fromEmail: v("GROWTH_SHOP_FROM_EMAIL"),
  sheetUrl: v("GOOGLE_SCRIPT_URL"),
  n8nUrl: v("N8N_GROWTH_SHOP_WEBHOOK_URL"),
  n8nSecret: v("N8N_GROWTH_SHOP_SECRET"),
};

export const baseUrl =
  process.env.VERCEL_ENV === "preview" && process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : SITE_URL;

/**
 * 'test' : Stripe test key, on local and preview deployments only.
 * 'live' : Stripe live key AND GROWTH_SHOP_LIVE=true.
 * 'off'  : anything else, or if a system needed to fulfil an order is missing.
 *          We never take a payment we could not record and confirm.
 */
export function shopMode(): "off" | "test" | "live" {
  if (!env.webhookSecret || !env.supabaseUrl || !env.supabaseKey || !env.resendKey || !env.fromEmail) return "off";
  if (/^(sk|rk)_test_/.test(env.stripeSecret)) return process.env.VERCEL_ENV === "production" ? "off" : "test";
  if (/^(sk|rk)_live_/.test(env.stripeSecret) && v("GROWTH_SHOP_LIVE").toLowerCase() === "true") return "live";
  return "off";
}

let stripe: Stripe | null = null;
export const getStripe = () => (stripe ??= new Stripe(env.stripeSecret));

export const getDb = () => createClient(env.supabaseUrl, env.supabaseKey, { auth: { persistSession: false } });

/** Stripe Checkout session IDs are long and unguessable, so one acts as the key to its own order. */
export const isSessionId = (id: unknown): id is string => typeof id === "string" && /^cs_(test|live)_[A-Za-z0-9]{10,200}$/.test(id);
export const SESSION_COOKIE = "gs_order";

/** Returns the session only if it is a paid Growth Shop order. */
export async function getPaidSession(id: string | undefined) {
  if (!isSessionId(id) || shopMode() === "off") return null;
  try {
    const s = await getStripe().checkout.sessions.retrieve(id);
    return s.metadata?.source === "growth-shop" && s.payment_status !== "unpaid" ? s : null;
  } catch (e) {
    console.error("growth-shop: could not load session", e);
    return null;
  }
}
