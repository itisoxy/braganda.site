import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { X } from "lucide-react";
import { gbp, getService, services, SITE_URL } from "@/lib/growth-shop/catalog";
import { shopMode } from "@/lib/growth-shop/config";
import BuyButton from "@/components/growth-shop/BuyButton";
import TrackView from "@/components/growth-shop/TrackView";
import { toItem } from "@/components/growth-shop/track";
import { Faqs, faqSchema, h2, JsonLd, Tick } from "@/components/growth-shop/parts";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => services.map((s) => ({ slug: s.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = getService((await params).slug);
  if (!s) return {};
  const url = `${SITE_URL}/growth-shop/${s.slug}`;
  return { ...s.seo, alternates: { canonical: url }, openGraph: { ...s.seo, url, siteName: "Braganda", locale: "en_GB", type: "website" } };
}

export default async function ServicePage({ params }: Props) {
  const s = getService((await params).slug);
  if (!s) notFound();
  const url = `${SITE_URL}/growth-shop/${s.slug}`;
  const open = shopMode() !== "off";
  const buy = { slug: s.slug, name: s.name, price: s.price, payNow: s.payNow, kind: s.kind };
  const terms = s.payNow < s.price ? `${gbp(s.payNow)} now, ${gbp(s.price - s.payNow)} on completion` : "One payment, no retainer";

  return (
    <>
      <TrackView event="view_item" data={{ value: s.price, items: [toItem(s)] }} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Service", "@id": `${url}#service`, name: s.name, serviceType: s.serviceType, description: s.intro, url,
              provider: { "@type": "Organization", name: "Braganda", url: SITE_URL },
              areaServed: { "@type": "Country", name: "United Kingdom" },
              offers: { "@type": "Offer", price: s.price, priceCurrency: "GBP", url },
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Growth Shop", item: `${SITE_URL}/growth-shop` },
                { "@type": "ListItem", position: 2, name: s.name, item: url },
              ],
            },
            faqSchema(s.faqs),
          ],
        }}
      />

      <section className="pt-28 md:pt-36 pb-16 md:pb-24 px-6 bg-white">
        <div className="max-w-[1280px] mx-auto">
          <nav aria-label="Breadcrumb" className="font-body text-sm text-[#5E5E5E] mb-8">
            <Link href="/growth-shop" className="text-[#B12500] underline underline-offset-4">Growth Shop</Link>
            <span className="mx-2" aria-hidden>/</span>{s.name}
          </nav>
          <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-12 lg:gap-20 items-start">
            <div>
              <h1>
                <span className="block font-heading font-bold text-xl text-[#B12500] mb-4">{s.name}</span>
                <span className="block font-heading font-bold text-[clamp(38px,9vw,72px)] lg:text-[clamp(52px,5.4vw,72px)] leading-[0.98] tracking-[-0.04em] text-[#1B1B1B] text-balance">{s.headline}</span>
              </h1>
              <p className="font-body text-lg md:text-xl text-[#5E5E5E] leading-relaxed mt-8 max-w-2xl">{s.intro}</p>
            </div>
            <aside aria-label="Price and order" className="bg-[#EFDED9] p-8 md:p-10">
              {s.standardPrice && <p className="font-body text-base text-[#5E4A45]">Bought separately <s>{gbp(s.standardPrice)}</s></p>}
              <p className="font-heading font-bold text-7xl tracking-[-4px] text-[#1B1B1B]">{gbp(s.price)}</p>
              <p className="font-body text-base text-[#1B1B1B] mt-3">{terms}</p>
              <div className="border-y border-[#1B1B1B]/15 py-5 my-6">
                <p className="font-heading font-bold text-lg text-[#1B1B1B]">Delivered in {s.delivery}</p>
                <p className="font-body text-sm text-[#5E4A45] mt-1 leading-relaxed">Counted {s.deliveryNote}.</p>
              </div>
              <BuyButton service={buy} open={open} className="w-full" />
              <p className="font-body text-sm text-[#5E4A45] mt-4 leading-relaxed">
                {open ? "Secure checkout by Stripe. For business customers. " : "We will reply with everything you need to get started. "}
                <Link href="/growth-shop/terms" className="underline underline-offset-4">Terms and refunds</Link>
              </p>
            </aside>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 px-6 bg-[#1B1B1B] text-white">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16">
          <div><h2 className="font-heading font-bold text-lg text-white/60 mb-3">The problem</h2><p className="font-heading font-medium text-2xl leading-snug">{s.problem}</p></div>
          <div><h2 className="font-heading font-bold text-lg text-white/60 mb-3">What you get</h2><p className="font-heading font-medium text-2xl leading-snug">{s.outcome}</p></div>
        </div>
      </section>

      <section className="py-20 md:py-28 px-6 bg-white">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-[1fr_1.6fr] gap-12">
          <h2 className={`${h2} text-[#1B1B1B]`}>What&apos;s included</h2>
          <dl className="border-t border-[#1B1B1B]">
            {s.includes.map((x) => (
              <div key={x.title} className="grid grid-cols-1 sm:grid-cols-[220px_1fr] gap-1 sm:gap-8 py-6 border-b border-[#E5E5E5]">
                <dt className="font-heading font-bold text-lg text-[#1B1B1B]">{x.title}</dt>
                <dd className="font-body text-base text-[#5E5E5E] leading-relaxed">{x.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="py-20 md:py-28 px-6 bg-[#F3F3F3]">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-8 md:p-10">
            <h2 className="font-heading font-bold text-2xl text-[#1B1B1B] mb-6">A good fit if</h2>
            <ul className="space-y-4">{s.goodFit.map((x) => <Tick key={x}>{x}</Tick>)}</ul>
          </div>
          <div className="bg-white p-8 md:p-10">
            <h2 className="font-heading font-bold text-2xl text-[#1B1B1B] mb-6">Not included</h2>
            <ul className="space-y-4">
              {s.excludes.map((x) => (
                <li key={x} className="flex items-start gap-3 font-body text-base text-[#5E5E5E] leading-relaxed"><X className="w-4 h-4 mt-1 flex-shrink-0" aria-hidden />{x}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 px-6 bg-white">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-[1fr_1.6fr] gap-12">
          <h2 className={`${h2} text-[#1B1B1B]`}>Questions about this service</h2>
          <Faqs items={s.faqs} />
        </div>
      </section>

      <section className="py-20 md:py-24 px-6 bg-[#EFDED9]">
        <div className="max-w-[1280px] mx-auto">
          <h2 className={`${h2} text-[#1B1B1B] mb-10`}>Want to go further?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {s.next.map((slug) => getService(slug)!).map((n) => (
              <Link key={n.slug} href={`/growth-shop/${n.slug}`} className="group bg-white p-8 flex flex-col">
                <span className="flex items-baseline justify-between gap-6">
                  <span className="font-heading font-bold text-xl text-[#1B1B1B] group-hover:text-[#B12500] transition-colors">{n.name}</span>
                  <span className="font-heading font-bold text-2xl text-[#B12500]">{gbp(n.price)}</span>
                </span>
                <span className="font-body text-base text-[#5E5E5E] leading-relaxed mt-3">{n.outcome}</span>
              </Link>
            ))}
            {s.next.length < 2 && (
              <Link href="/contact" className="group bg-white p-8 flex flex-col">
                <span className="flex items-baseline justify-between gap-6">
                  <span className="font-heading font-bold text-xl text-[#1B1B1B] group-hover:text-[#B12500] transition-colors">Digital Growth System</span>
                  <span className="font-heading font-bold text-2xl text-[#B12500]">£2,000</span>
                </span>
                <span className="font-body text-base text-[#5E5E5E] leading-relaxed mt-3">A website or landing page system connected to your CRM, with automated follow-up. Contact us to confirm the scope.</span>
              </Link>
            )}
          </div>
        </div>
      </section>

      <section className="py-24 px-6 bg-[#1B1B1B] text-white border-b border-white/10">
        <div className="max-w-[1280px] mx-auto flex flex-col lg:flex-row lg:items-end justify-between gap-10">
          <div>
            <h2 className="font-heading font-bold text-[clamp(40px,7vw,72px)] leading-[0.95] tracking-[-0.04em]">{s.name}</h2>
            <p className="font-body text-lg text-white/70 mt-5">{gbp(s.price)}. {terms}. Delivered in {s.delivery}.</p>
          </div>
          <div className="flex-shrink-0 [&_p]:text-white"><BuyButton service={buy} open={open} /></div>
        </div>
      </section>

      {/* Keeps the price and order button in reach on phones */}
      <div className="lg:hidden sticky bottom-0 z-40 bg-white border-t border-[#1B1B1B] px-6 py-3 flex items-center justify-between gap-4">
        <span className="font-heading font-bold text-2xl tracking-[-1px] text-[#1B1B1B]">{gbp(s.price)}</span>
        <span className="flex flex-col items-end"><BuyButton service={buy} open={open} compact /></span>
      </div>
    </>
  );
}
