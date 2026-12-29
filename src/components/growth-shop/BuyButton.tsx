"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Service } from "@/lib/growth-shop/catalog";
import { attribution, toItem, track } from "./track";

type Props = {
  service: Pick<Service, "slug" | "name" | "price" | "payNow" | "kind">;
  open: boolean;
  className?: string;
  compact?: boolean;
};

export default function BuyButton({ service, open, className = "", compact = false }: Props) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const style = `inline-flex items-center justify-center gap-2 bg-[#B12500] text-white font-heading font-bold text-sm uppercase tracking-[1.4px] hover:bg-[#8f1d00] transition-colors disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B12500] ${compact ? "px-5 py-3" : "px-8 py-4"} ${className}`;

  if (!open) return <Link href="/contact" className={style}>Contact us to order</Link>;

  const buy = async () => {
    setBusy(true);
    setError("");
    track("begin_checkout", { value: service.payNow, items: [toItem(service)] });
    try {
      const res = await fetch("/api/growth-shop/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ service: service.slug, utm: attribution() }),
      });
      const data = await res.json();
      if (!res.ok || !data.url) throw new Error(data.error);
      window.location.assign(data.url);
    } catch (e) {
      setError((e instanceof Error && e.message) || "Checkout couldn't start. Please try again.");
      setBusy(false);
    }
  };

  const deposit = service.payNow < service.price;
  return (
    <>
      <button type="button" onClick={buy} disabled={busy} className={style}>
        {busy ? "Opening checkout…" : <>{deposit ? `Pay £${service.payNow} to start` : "Buy now"} <ArrowRight className="w-4 h-4" aria-hidden /></>}
      </button>
      {error && <p role="alert" className="mt-3 font-body text-sm text-[#B12500]">{error}</p>}
    </>
  );
}
