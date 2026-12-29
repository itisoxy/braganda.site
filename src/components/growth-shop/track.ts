import type { Service } from "@/lib/growth-shop/catalog";

type Item = Pick<Service, "slug" | "name" | "price" | "kind">;
type Layer = { dataLayer?: unknown[] };

export const toItem = (s: Item) => ({ item_id: s.slug, item_name: s.name, item_category: s.kind, price: s.price, quantity: 1 });

/** Sends a GA4 ecommerce event to the existing Google Tag Manager container. */
export function track(event: string, ecommerce: Record<string, unknown>) {
  const w = window as unknown as Layer;
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ ecommerce: null }, { event, ecommerce: { currency: "GBP", ...ecommerce } });
}

// Campaign tags from the first Growth Shop page of the visit. Held in memory only: nothing is stored on the device.
let utm: Record<string, string> | null = null;
export function attribution() {
  if (!utm || !Object.keys(utm).length) {
    utm = Object.fromEntries([...new URLSearchParams(window.location.search)].filter(([k]) => k.startsWith("utm_")));
  }
  return utm;
}
