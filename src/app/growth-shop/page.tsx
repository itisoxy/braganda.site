import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { bundles, gbp, getService, groups, services, shopFaqs, SITE_URL } from "@/lib/growth-shop/catalog";
import { Faqs, faqSchema, h2, JsonLd, ServiceCard, Tick } from "@/components/growth-shop/parts";
import TrackView from "@/components/growth-shop/TrackView";
import { toItem } from "@/components/growth-shop/track";

const title = "Growth Shop: Fixed-Price Websites, Landing Pages & AI Search | Braganda";
const description = "Order expert digital growth services online. Ads, local and AI search, landing pages and follow-up for £250, websites for £1,000. Clear scope, no retainers.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${SITE_URL}/growth-shop` },
  openGraph: { title, description, url: `${SITE_URL}/growth-shop`, siteName: "Braganda", locale: "en_GB", type: "website" },
};

const values = [
  { title: "Fixed, transparent pricing", body: "The price is on the page. Anything extra is quoted before we do it." },
  { title: "Clearly defined deliverables", body: "Every service lists what is included and what isn't." },
  { title: "Expert implementation", body: "We do the work and hand it over finished, not as a list of advice." },
  { title: "No lengthy contracts", body: "One order, one payment plan, no monthly retainer." },
];

const steps = [
  { title: "Choose a service", body: "Read the scope and the delivery time. No discovery call needed." },
  { title: "Pay online", body: "Secure checkout by Stripe. Your confirmation arrives by email." },
  { title: "Tell us about your business", body: "A short questionnaire opens straight after payment." },
  { title: "Get your finished work", body: "Delivered within the time stated on the service page." },
];

const work = [
  { src: "/portfolio-abby-dental.png", name: "Abby Dental" },
  { src: "/portfolio-aesthetics-central.png", name: "Aesthetics Central" },
  { src: "/portfolio-luxe-cosmetics.png", name: "Luxe Cosmetics" },
];

export default function GrowthShopPage() {
  return (
    <>
      <TrackView event="view_item_list" data={{ item_list_name: "Growth Shop", items: services.map(toItem) }} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            { "@type": "CollectionPage", name: "Braganda Growth Shop", description, url: `${SITE_URL}/growth-shop`, mainEntity: { "@type": "ItemList", itemListElement: services.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: s.name, url: `${SITE_URL}/growth-shop/${s.slug}` })) } },
            faqSchema(shopFaqs),
          ],
        }}
      />

      {/* Hero: the headline and the price list share the first screen */}
      <section className="pt-28 md:pt-36 pb-16 md:pb-24 px-6 bg-white">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-[1.15fr_1fr] gap-12 lg:gap-16 items-center">
          <div>
            <p className="label-text mb-6">Braganda Growth Shop</p>
            <h1 className="font-heading font-bold text-[clamp(44px,12.5vw,88px)] lg:text-[clamp(60px,6.6vw,88px)] leading-[0.95] tracking-[-0.045em] text-[#1B1B1B]">
              Get found.<br />Get noticed.<br /><span className="text-[#B12500]">Get customers.</span>
            </h1>
            <p className="font-body text-lg text-[#5E5E5E] max-w-xl mt-8 leading-relaxed">
              Expert digital growth services for ambitious businesses. Transparent pricing, defined deliverables and no unnecessary retainers.
            </p>
            <a href="#services" className="mt-8 inline-flex items-center gap-2 bg-[#B12500] text-white font-heading font-bold text-sm uppercase tracking-[1.4px] px-8 py-4 hover:bg-[#8f1d00] transition-colors">
              Shop services <ArrowRight className="w-4 h-4" aria-hidden />
            </a>
          </div>
          <nav aria-label="Price list" className="bg-[#EFDED9] p-6 md:p-10">
            <p className="font-heading font-bold text-lg text-[#1B1B1B] pb-4 border-b-2 border-[#1B1B1B]">Price list</p>
            {[...groups, { id: "bundle", title: "Bundle and save", services: bundles }].map((g) => (
              <div key={g.id} className="pt-5 pb-3 border-b border-[#1B1B1B]/15 last:border-0 last:pb-0">
                <p className="font-body text-sm text-[#5E4A45] mb-1">{g.title}</p>
                <ul>
                  {g.services.map((s) => (
                    <li key={s.slug}>
                      <Link href={`/growth-shop/${s.slug}`} className="group flex items-baseline justify-between gap-6 py-2">
                        <span className="font-heading font-bold text-base md:text-lg leading-snug text-[#1B1B1B] group-hover:text-[#B12500] transition-colors">{s.name}</span>
                        <span className="font-heading font-bold text-lg md:text-xl tracking-[-0.5px] text-[#B12500] tabular-nums">{gbp(s.price)}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
      </section>

      <section aria-label="Why buy from the Growth Shop" className="px-6 bg-[#1B1B1B]">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v) => (
            <div key={v.title} className="py-8 lg:py-12 sm:pr-10 border-b last:border-0 lg:border-0 border-white/10">
              <h2 className="font-heading font-bold text-lg text-white">{v.title}</h2>
              <p className="font-body text-sm text-white/70 leading-relaxed mt-2">{v.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="services" className="py-20 md:py-28 px-6 bg-[#F3F3F3] scroll-mt-16">
        <div className="max-w-[1280px] mx-auto">
          <h2 className={`${h2} text-[#1B1B1B] mb-12 max-w-3xl`}>Pick the problem you want to fix first.</h2>
          {groups.map((g) => (
            <div key={g.id} id={g.id} className="grid grid-cols-1 lg:grid-cols-[1fr_3fr] gap-6 lg:gap-10 border-t-2 border-[#1B1B1B] pt-8 mb-16 scroll-mt-20">
              <div>
                <h3 className="font-heading font-bold text-3xl tracking-[-1px] text-[#1B1B1B]">{g.title}</h3>
                <p className="font-body text-base text-[#5E5E5E] leading-relaxed mt-3 max-w-md">{g.body}</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">{g.services.map((s) => <ServiceCard key={s.slug} s={s} />)}</div>
            </div>
          ))}
          <p className="font-body text-base text-[#5E5E5E] max-w-3xl leading-relaxed">
            Need your website connected to a CRM with automated follow-up? That is our Digital Growth System, at £2,000.{" "}
            <Link href="/contact" className="text-[#B12500] font-medium underline underline-offset-4">Tell us what you need</Link> and we will confirm the scope with you.
          </p>
        </div>
      </section>

      {bundles.map((b) => (
        <section key={b.slug} className="py-20 md:py-28 px-6 bg-[#EFDED9]">
          <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <h2 className={`${h2} text-[#1B1B1B]`}>{b.headline}</h2>
              <p className="font-body text-lg text-[#5E4A45] leading-relaxed mt-6 max-w-lg">{b.intro}</p>
            </div>
            <div className="bg-white p-8 md:p-10">
              <h3 className="font-heading font-bold text-2xl text-[#1B1B1B] mb-6">{b.name}</h3>
              <dl className="font-body text-base text-[#1B1B1B]">
                {b.contains!.map((slug) => (
                  <div key={slug} className="flex justify-between gap-6 py-3 border-b border-[#E5E5E5]">
                    <dt>{getService(slug)!.name}</dt><dd className="tabular-nums">{gbp(getService(slug)!.price)}</dd>
                  </div>
                ))}
                <div className="flex justify-between gap-6 py-3 border-b-2 border-[#1B1B1B] text-[#5E5E5E]">
                  <dt>Bought separately</dt><dd className="tabular-nums line-through">{gbp(b.standardPrice!)}</dd>
                </div>
                <div className="flex justify-between items-baseline gap-6 pt-5">
                  <dt className="font-heading font-bold text-lg">Together</dt>
                  <dd className="font-heading font-bold text-5xl tracking-[-2px] text-[#B12500] tabular-nums">{gbp(b.price)}</dd>
                </div>
              </dl>
              <Link href={`/growth-shop/${b.slug}`} className="mt-8 w-full inline-flex items-center justify-center gap-2 bg-[#B12500] text-white font-heading font-bold text-sm uppercase tracking-[1.4px] px-6 py-4 hover:bg-[#8f1d00] transition-colors">
                View bundle <ArrowRight className="w-4 h-4" aria-hidden />
              </Link>
            </div>
          </div>
        </section>
      ))}

      <section className="py-20 md:py-28 px-6 bg-white">
        <div className="max-w-[1280px] mx-auto">
          <h2 className={`${h2} text-[#1B1B1B] mb-12`}>How it works</h2>
          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10">
            {steps.map((s, i) => (
              <li key={s.title} className="border-t-2 border-[#1B1B1B] pt-6">
                <span className="font-heading font-bold text-5xl tracking-[-2px] text-[#B12500]">{i + 1}</span>
                <h3 className="font-heading font-bold text-xl text-[#1B1B1B] mt-5">{s.title}</h3>
                <p className="font-body text-base text-[#5E5E5E] leading-relaxed mt-2">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-20 md:py-28 px-6 bg-[#F3F3F3]">
        <div className="max-w-[1280px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
            <div>
              <h2 className={`${h2} text-[#1B1B1B]`}>See our design work</h2>
              <p className="font-body text-lg text-[#5E5E5E] mt-4 max-w-xl leading-relaxed">Demonstration websites designed by Braganda, so you can judge the standard before you order.</p>
            </div>
            <Link href="/portfolio" className="inline-flex items-center gap-2 font-heading font-bold text-sm uppercase tracking-[1.4px] text-[#B12500]">
              View portfolio <ArrowRight className="w-4 h-4" aria-hidden />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {work.map((w) => (
              <figure key={w.src} className="bg-white border border-[#E5E5E5]">
                <div className="relative h-64 lg:h-72">
                  <Image src={w.src} alt={`${w.name} demonstration website`} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover object-top" />
                </div>
                <figcaption className="p-5 font-heading font-bold text-base text-[#1B1B1B]">{w.name}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 px-6 bg-white">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-[1fr_1.6fr] gap-12">
          <h2 className={`${h2} text-[#1B1B1B]`}>Before you buy</h2>
          <Faqs items={shopFaqs} />
        </div>
      </section>

      <section className="py-24 md:py-32 px-6 bg-[#1B1B1B] text-white border-b border-white/10">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-end">
          <h2 className="font-heading font-bold text-[clamp(44px,8vw,88px)] leading-[0.95] tracking-[-0.045em]">Start with one thing that brings in work.</h2>
          <div>
            <ul className="space-y-3 mb-8 [&_span:last-child]:text-white/80">
              <Tick>Services from £250</Tick>
              <Tick>Order online in a few minutes</Tick>
              <Tick>No retainer afterwards</Tick>
            </ul>
            <a href="#services" className="inline-flex items-center gap-2 bg-[#B12500] text-white font-heading font-bold text-sm uppercase tracking-[1.4px] px-8 py-4 hover:bg-[#8f1d00] transition-colors">
              Choose a service <ArrowRight className="w-4 h-4" aria-hidden />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
