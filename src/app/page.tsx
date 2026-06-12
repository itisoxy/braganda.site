"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ImageGallery from "@/components/ui/image-gallery";

// ─── HERO ────────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section className="relative pt-16 min-h-screen flex items-center overflow-hidden bg-white">
      {/* Atmospheric bg at 40% opacity */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/bg-atmospheric.png')",
          opacity: 0.4,
        }}
        aria-hidden
      />
      {/* Subtle white gradient overlay so text stays readable */}
      <div className="absolute inset-0 bg-gradient-to-r from-white/80 via-white/60 to-transparent" aria-hidden />

      <div className="relative z-10 max-w-[1280px] mx-auto px-6 w-full py-24">
        <div className="max-w-3xl">
          <p className="label-text mb-6">Digital Growth, Scaled Your Way</p>
          <h1 className="font-heading font-bold text-[72px] md:text-[96px] leading-[0.95] tracking-[-4px] text-[#1B1B1B] mb-8">
            Digital Growth<br />
            Scaled<br />
            <span className="text-[#B12500]">Your Way.</span>
          </h1>
          <p className="font-body text-lg text-[#5E5E5E] max-w-xl mb-10 leading-relaxed">
            Strategy, websites, SEO, GEO and paid media — built as one connected system for founders and brands ready to scale.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/contact"
              className="bg-[#B12500] text-white font-heading font-bold text-sm uppercase tracking-[1.4px] px-6 py-3 hover:bg-[#8f1d00] transition-colors flex items-center gap-2"
            >
              Start Your Project <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/portfolio"
              className="border border-[#1B1B1B] text-[#1B1B1B] font-heading font-bold text-sm uppercase tracking-[1.4px] px-6 py-3 hover:bg-[#1B1B1B] hover:text-white transition-colors"
            >
              View Our Work
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── WHO WE WORK WITH ────────────────────────────────────────────────────────
const verticals = [
  {
    num: "01",
    title: "Founders",
    desc: "We help founders build a digital presence that wins trust, drives leads, and accelerates growth.",
    href: "/who-we-help/founders",
  },
  {
    num: "02",
    title: "SME",
    desc: "We help SMBs attract customers, boost bookings, and scale affordably.",
    href: "/who-we-help/small-businesses",
  },
  {
    num: "03",
    title: "Marketing Leaders",
    desc: "We work with marketing leaders who need execution firepower without the overhead.",
    href: "/who-we-help/marketing-leaders",
  },
  {
    num: "04",
    title: "VC",
    desc: "We help VCs accelerate portfolio value — one company at a time.",
    href: "/who-we-help/vc",
  },
];

function WhoWeWorkWith() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-[1280px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div>
            <p className="label-text mb-4">Verticals</p>
            <h2 className="font-heading font-bold text-[72px] md:text-[96px] leading-[0.95] tracking-[-4px] text-[#1B1B1B] mb-6">
              Who We<br />Work<br />With<span className="text-[#B12500]">.</span>
            </h2>
            <p className="font-body text-xl text-[#5E5E5E] leading-relaxed max-w-md">
              We partner with ambitious leaders who understand that digital presence is their most valuable asset.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-0 border border-[#E5E5E5]">
            {verticals.map((v) => (
              <Link
                key={v.num}
                href={v.href}
                className="group border border-[#E5E5E5] p-8 hover:bg-[#EFDED9] transition-colors"
              >
                <span className="font-heading font-bold text-4xl text-[#1B1B1B]/10 block mb-4">{v.num}</span>
                <h3 className="font-heading font-bold text-xl uppercase tracking-wide text-[#1B1B1B] mb-3 group-hover:text-[#B12500] transition-colors">
                  {v.title}
                </h3>
                <p className="font-body text-sm text-[#737373] leading-relaxed">{v.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── SERVICES TABS ───────────────────────────────────────────────────────────
const serviceTabs = [
  {
    id: "web",
    label: "Web Dev",
    tiers: [
      {
        name: "Launch",
        subtitle: "🎯 Best for startups & small businesses",
        features: [
          "3-page strategy-led website",
          "Custom UX & UI",
          "SEO foundations",
          "Mobile-first design",
          "Basic analytics setup",
          "2 rounds of revisions",
          "Optional chatbot add-on",
        ],
        cta: "Enquire for Specs",
        featured: false,
      },
      {
        name: "Growth",
        subtitle: "🎯 Best for scaling brands",
        features: [
          "Everything in Launch +",
          "SEO blog + content structure",
          "Landing pages (up to 2)",
          "Messaging alignment session",
          "4 rounds of revisions",
          "Optional chatbot",
        ],
        cta: "Most Selected",
        featured: true,
      },
      {
        name: "Pro",
        subtitle: "Everything in Growth + enterprise features",
        features: [
          "Multi-segment pages",
          "Complex funnel builds",
          "Paid traffic landing pages",
          "CRM + automation integration",
          "Ongoing analytics reporting",
          "Premium support + revisions",
          "Chatbot included",
        ],
        cta: "Custom Quote",
        featured: false,
      },
    ],
  },
  {
    id: "seo",
    label: "SEO",
    tiers: [
      {
        name: "Starter",
        subtitle: "Keyword foundation and technical audit for new sites.",
        features: ["Keyword research", "On-page optimisation", "Search Console setup"],
        cta: "Enquire for Specs",
        featured: false,
      },
      {
        name: "Growth",
        subtitle: "Performance expansion across the customer journey.",
        features: ["Advanced keyword mapping", "Content strategy", "Competitor gap analysis"],
        cta: "Most Selected",
        featured: true,
      },
      {
        name: "Pro",
        subtitle: "Enterprise-level SEO with automation and dedicated analyst.",
        features: ["Enterprise SEO system", "Automated reporting", "Dedicated SEO analyst"],
        cta: "Custom Quote",
        featured: false,
      },
    ],
  },
  {
    id: "geo",
    label: "GEO",
    tiers: [
      {
        name: "Starter",
        subtitle: "Local presence with Google Business optimisation.",
        features: ["Location landing pages", "Google Business setup", "Local schema"],
        cta: "Enquire for Specs",
        featured: false,
      },
      {
        name: "Growth",
        subtitle: "Multi-region reach with advanced GEO targeting.",
        features: ["Multi-territory targeting", "Regional ad landing pages", "City-level analytics"],
        cta: "Most Selected",
        featured: true,
      },
      {
        name: "Pro",
        subtitle: "Global positioning with full-scale international SEO.",
        features: ["International SEO", "Multilingual setup", "Data-layer precision targeting"],
        cta: "Custom Quote",
        featured: false,
      },
    ],
  },
  {
    id: "ads",
    label: "Ads",
    tiers: [
      {
        name: "Starter",
        subtitle: "Single-platform setup with conversion tracking.",
        features: ["Google or Meta setup", "Conversion tracking", "Starter campaign management"],
        cta: "Enquire for Specs",
        featured: false,
      },
      {
        name: "Growth",
        subtitle: "Multi-channel ad orchestration with A/B testing.",
        features: ["Google, Meta, LinkedIn", "A/B testing", "Funnel alignment with SEO"],
        cta: "Most Selected",
        featured: true,
      },
      {
        name: "Pro",
        subtitle: "Full media ecosystem with predictive analytics.",
        features: ["Full media management", "Predictive analytics AI", "Dedicated dashboard"],
        cta: "Custom Quote",
        featured: false,
      },
    ],
  },
  {
    id: "strategy",
    label: "Strategy",
    tiers: [
      {
        name: "Discovery",
        subtitle: "Brand discovery and competitive positioning.",
        features: ["Brand discovery", "Funnel mapping", "Messaging strategy"],
        cta: "Enquire for Specs",
        featured: false,
      },
      {
        name: "Growth",
        subtitle: "Omnichannel campaign alignment and reporting.",
        features: ["Omnichannel alignment", "GA4 + Looker Studio", "Audience segmentation"],
        cta: "Most Selected",
        featured: true,
      },
      {
        name: "Enterprise",
        subtitle: "Quarterly strategic evolution for market leadership.",
        features: ["Quarterly planning", "Scalable growth systems", "Board-level consulting"],
        cta: "Custom Quote",
        featured: false,
      },
    ],
  },
];

function ServicesSection() {
  const [activeTab, setActiveTab] = useState("web");
  const tab = serviceTabs.find((t) => t.id === activeTab)!;

  return (
    <section className="py-20 px-6 bg-[#EFDED9]">
      <div className="max-w-[1280px] mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-10">
          <div>
            <p className="label-text" style={{ color: "#B12500" }}>Our Capabilities</p>
            <h2 className="font-heading font-bold text-5xl uppercase tracking-[-2.4px] text-[#1B1B1B] mt-2">
              Services
            </h2>
          </div>
          <p className="font-body text-lg text-[#241A1A] max-w-md leading-relaxed">
            We offer both standardised pricing and bespoke solution packages to fit your business&apos;s exact needs.
          </p>
        </div>

        <div className="border-b border-[#1B1B1B]/10 flex gap-8 mb-10 overflow-x-auto">
          {serviceTabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id)}
              className={`pb-5 text-sm font-heading font-bold uppercase tracking-[1.4px] whitespace-nowrap transition-colors border-b-2 -mb-px ${
                activeTab === t.id
                  ? "border-[#B12500] text-[#B12500]"
                  : "border-transparent text-[#1B1B1B]/40 hover:text-[#1B1B1B]"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3">
          {tab.tiers.map((tier) => (
            <div
              key={tier.name}
              className={`p-12 flex flex-col justify-between ${
                tier.featured ? "bg-white border-t-4 border-[#B12500]" : "bg-[#F3F3F3]"
              }`}
            >
              <div>
                <h3 className="font-heading font-bold text-2xl uppercase text-[#1B1B1B] mb-2">{tier.name}</h3>
                <p className="font-body text-sm text-[#1B1B1B]/60 leading-relaxed mb-6">{tier.subtitle}</p>
                <ul className="space-y-4">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-center gap-3">
                      <span className="w-3 h-3 bg-[#B12500] flex-shrink-0" />
                      <span className="font-body text-sm font-medium text-[#1B1B1B]">{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                href="/pricing"
                className="mt-8 flex items-center gap-2 font-heading font-bold text-sm text-[#B12500] uppercase tracking-wide hover:gap-3 transition-all"
              >
                {tier.cta} <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── IMAGE BREAK ─────────────────────────────────────────────────────────────
function ImageBreak() {
  return (
    <div
      className="h-[400px] w-full bg-fixed bg-cover bg-center"
      style={{
        backgroundImage:
          "url('/bg-atmospheric.png')",
      }}
    />
  );
}

// ─── WHY BRAGANDA ────────────────────────────────────────────────────────────
const whyItems = [
  {
    title: "Fast, Focused Delivery",
    body: "Our modular development framework allows us to launch high-performance ecosystems in weeks, not months, without compromising on custom architectural integrity.",
  },
  {
    title: "Agency-Grade Quality",
    body: "Every build, campaign and strategy is engineered to the same standard we'd be proud to put our name on — because we do.",
  },
  {
    title: "Expertise That Delivers",
    body: "We don't hand you off to junior teams. Senior strategists and developers manage your project from discovery to launch.",
  },
  {
    title: "Structural Integrity",
    body: "We build systems that hold up. Clean code, documented processes, and scalable architecture — so growth doesn't break what we built.",
  },
];

function WhyBraganda() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-[1280px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div>
            <p className="label-text mb-4" style={{ color: "#B12500" }}>Values</p>
            <h2 className="font-heading font-bold text-[60px] leading-[1] tracking-[-3px] text-[#1B0A08] mb-6">
              Why Braganda?
            </h2>
            <p className="font-body text-lg text-[#A3A3A3] max-w-sm leading-relaxed">
              We partner with ambitious leaders who understand that digital presence is their most valuable asset.
            </p>
          </div>
          <div className="space-y-0">
            {whyItems.map((item, i) => (
              <div key={i} className="border-b border-[#E5E5E5]">
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  className="w-full flex items-center justify-between py-8 text-left group"
                >
                  <h3 className="font-heading font-bold text-xl uppercase tracking-[1px] text-[#120202] group-hover:text-[#B12500] transition-colors">
                    {item.title}
                  </h3>
                  <span className="w-3.5 h-3.5 bg-[#B12500] flex-shrink-0 ml-4" />
                </button>
                {open === i && (
                  <p className="font-body text-base text-[#737373] leading-relaxed pb-8">
                    {item.body}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── OUR WORK ────────────────────────────────────────────────────────────────
function OurWork() {
  return (
    <section className="pt-16 bg-white">
      <div className="max-w-[1280px] mx-auto px-6">
        <h2 className="font-heading font-bold text-4xl uppercase tracking-tight text-[#1B1B1B] mb-2">
          Our Work
        </h2>
      </div>
      <ImageGallery />
      <div className="max-w-[1280px] mx-auto px-6 pb-16">
        <Link
          href="/portfolio"
          className="inline-flex items-center gap-2 font-heading font-bold text-sm uppercase tracking-[1.4px] text-[#B12500] hover:gap-4 transition-all"
        >
          View Full Portfolio <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </section>
  );
}

// ─── HOW WE WORK ─────────────────────────────────────────────────────────────
const steps = [
  {
    num: "01",
    title: "Discovery",
    short: "We audit your existing structure and define key performance indicators.",
  },
  {
    num: "02",
    title: "Scope & Start",
    short: "Blueprint finalisation and resource allocation for the build phase.",
  },
  {
    num: "03",
    title: "Build & Preview",
    short: "Iterative development with live transparency into our staging labs.",
  },
  {
    num: "04",
    title: "Launch & Support",
    short: "Full ecosystem deployment and continuous architectural maintenance.",
  },
];

function HowWeWork() {
  return (
    <section className="py-24 px-6 bg-[#1B1B1B] relative overflow-hidden">
      <div className="max-w-[1280px] mx-auto relative z-10">
        <p className="font-body text-xs uppercase tracking-[3.6px] text-[#B12500] mb-4">Our Methodology</p>
        <h2 className="font-heading font-bold text-5xl uppercase tracking-[-2.4px] text-[#F9F9F9] mb-16">
          How We Work
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-l border-white/10">
          {steps.map((step) => (
            <div key={step.num} className="border-r border-white/10 p-12 flex flex-col gap-4">
              <span className="font-heading font-bold text-[60px] leading-none text-[#F9F9F9] opacity-10">
                {step.num}
              </span>
              <h3 className="font-heading font-bold text-xl uppercase text-[#F9F9F9] mt-8">
                {step.title}
              </h3>
              <p className="font-body text-sm text-[#F9F9F9]/60 leading-relaxed">
                {step.short}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── CTA ─────────────────────────────────────────────────────────────────────
function CTASection() {
  return (
    <section className="py-32 px-6 bg-[#1B1B1B] text-white text-center border-t border-white/10">
      <div className="max-w-[1280px] mx-auto">
        <h2 className="font-heading font-bold text-[80px] md:text-[120px] leading-[0.9] tracking-[-6px] mb-10">
          Ready to Build?
        </h2>
        <div className="flex flex-wrap gap-6 justify-center items-center">
          <Link
            href="/contact"
            className="bg-[#B12500] text-white font-heading font-bold text-sm uppercase tracking-[1.4px] px-8 py-4 hover:bg-[#8f1d00] transition-colors"
          >
            Start a Project
          </Link>
          <a href="mailto:hello@braganda.co.uk" className="font-body text-sm text-white/50 hover:text-white transition-colors">
            hello@braganda.co.uk
          </a>
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <WhoWeWorkWith />
      <ServicesSection />
      <ImageBreak />
      <WhyBraganda />
      <OurWork />
      <HowWeWork />
      <CTASection />
    </>
  );
}
