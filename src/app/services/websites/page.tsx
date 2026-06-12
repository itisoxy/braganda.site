import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata = {
  title: "Website Development | Braganda",
  description: "From 3-page starter builds to enterprise-grade ecosystems — every site we build is fast, conversion-focused, and built to grow.",
};

const portfolioImages = [
  { src: "/portfolio-bc-conversions.png", label: "BC Conversions" },
  { src: "/portfolio-aesthetics-central.png", label: "Aesthetics Central" },
  { src: "/portfolio-luxe-cosmetics.png", label: "Luxe Cosmetics" },
  { src: "/portfolio-d-botox.png", label: "D Botox" },
  { src: "/portfolio-abby-dental.png", label: "Abby Dental" },
  { src: "/portfolio-downton-dentistry.png", label: "Downton Dentistry" },
];

const tiers = [
  {
    name: "Launch",
    subtitle: "Best for startups & small businesses",
    emoji: "🎯",
    price: "From £2,000",
    type: "One-off",
    features: [
      "3-page strategy-led website",
      "Custom UX & UI",
      "SEO foundations",
      "Mobile-first design",
      "Basic analytics setup",
      "2 rounds of revisions",
    ],
    chatbot: "Optional chatbot add-on",
    cta: "Get Started",
    featured: false,
  },
  {
    name: "Growth",
    subtitle: "Best for scaling brands",
    emoji: "🎯",
    price: "From £4,000",
    type: "One-off",
    badge: "Recommended",
    features: [
      "Everything in Launch +",
      "SEO blog + content structure",
      "Landing pages (up to 2)",
      "Messaging alignment session",
      "4 rounds of revisions",
    ],
    chatbot: "Optional chatbot add-on",
    cta: "Start Your Build",
    featured: true,
  },
  {
    name: "Pro",
    subtitle: "Enterprise-grade ecosystem",
    price: "From £7,500",
    type: "One-off",
    features: [
      "Everything in Growth +",
      "Multi-segment pages",
      "Complex funnel builds",
      "Paid traffic landing pages",
      "CRM + automation integration",
      "Ongoing analytics reporting",
      "Premium support + revisions",
    ],
    chatbot: "Chatbot included",
    cta: "Custom Quote",
    featured: false,
  },
];

const builtInFeatures = [
  { title: "Performance First", desc: "Every site is built for sub-2s load times with Lighthouse scores of 90+." },
  { title: "Conversion Architecture", desc: "Funnel-mapped layouts with CTAs, lead capture, and UX designed to convert." },
  { title: "SEO Ready", desc: "Technical SEO, structured data, and metadata built in from the first commit." },
  { title: "CMS Integrated", desc: "Content managed your way — your team always in control." },
  { title: "API Connected", desc: "CRM, chatbot, analytics, and third-party integrations built to your stack." },
  { title: "Mobile First", desc: "Responsive across all breakpoints — tested on real devices before launch." },
];

export default function WebsitesPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-24 px-6 bg-white">
        <div className="max-w-[1280px] mx-auto">
          <p className="label-text mb-6">Services — Websites</p>
          <h1 className="font-heading font-bold text-[72px] md:text-[96px] leading-[0.95] tracking-[-4px] text-[#1B1B1B] mb-8 max-w-4xl">
            Websites That Work as Hard as You Do<span className="text-[#B12500]">.</span>
          </h1>
          <p className="font-body text-xl text-[#737373] max-w-2xl leading-relaxed mb-12">
            From 3-page starter builds to enterprise-grade ecosystems — every site we build is fast, conversion-focused, and built to grow with your business.
          </p>
          <Link
            href="/contact"
            className="bg-[#B12500] text-white font-heading font-bold text-sm uppercase tracking-[1.4px] px-6 py-3 hover:bg-[#8f1d00] transition-colors inline-flex items-center gap-2"
          >
            Start Your Project <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Portfolio image cards — hover to expand, no open */}
      <section className="pb-0 px-6 bg-white">
        <div className="max-w-[1280px] mx-auto">
          <p className="label-text mb-6">Some of Our Websites</p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {portfolioImages.map((img) => (
              <div
                key={img.src}
                className="group relative overflow-hidden border border-[#E5E5E5] cursor-default"
              >
                <div className="overflow-hidden">
                  <img
                    src={img.src}
                    alt={img.label}
                    className="w-full h-56 object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="absolute inset-0 bg-[#1B1B1B]/0 group-hover:bg-[#1B1B1B]/30 transition-colors duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 bg-gradient-to-t from-[#1B1B1B]/80 to-transparent">
                  <span className="font-heading font-bold text-sm uppercase tracking-wide text-white">{img.label}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="pt-6 pb-16">
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 font-heading font-bold text-sm uppercase tracking-[1.4px] text-[#B12500] hover:gap-3 transition-all"
            >
              View Full Portfolio <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Pricing tiers */}
      <section className="py-20 px-6 bg-[#EFDED9]">
        <div className="max-w-[1280px] mx-auto">
          <p className="label-text mb-4">Packages</p>
          <h2 className="font-heading font-bold text-5xl uppercase tracking-[-2px] text-[#1B1B1B] mb-12">
            Choose Your Build
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3">
            {tiers.map((tier) => (
              <div
                key={tier.name}
                className={`p-12 flex flex-col justify-between ${
                  tier.featured ? "bg-white border-t-4 border-[#B12500]" : "bg-[#F3F3F3]"
                }`}
              >
                <div>
                  {tier.badge && (
                    <span className="inline-block bg-[#B12500] text-white text-xs font-heading font-bold uppercase tracking-[1.4px] px-3 py-1 mb-4">
                      {tier.badge}
                    </span>
                  )}
                  {tier.emoji && (
                    <p className="font-body text-sm text-[#737373] mb-1">{tier.emoji} {tier.subtitle}</p>
                  )}
                  <h3 className="font-heading font-bold text-2xl uppercase text-[#1B1B1B] mb-1">{tier.name}</h3>
                  <p className="font-heading font-bold text-2xl text-[#B12500] mb-6">
                    {tier.price} <span className="text-sm text-[#737373] font-body font-normal">({tier.type})</span>
                  </p>
                  <p className="font-body text-xs uppercase tracking-[1.4px] text-[#1B1B1B]/50 mb-3">Includes:</p>
                  <ul className="space-y-3 mb-6">
                    {tier.features.map((f) => (
                      <li key={f} className="flex items-start gap-3">
                        <span className="w-3 h-3 bg-[#B12500] flex-shrink-0 mt-0.5" />
                        <span className="font-body text-sm text-[#1B1B1B]">{f}</span>
                      </li>
                    ))}
                  </ul>
                  {tier.chatbot && (
                    <div className="border border-[#B12500]/30 bg-[#EFDED9]/50 px-4 py-3 mt-2">
                      <p className="font-body text-sm text-[#B12500] font-medium">+ {tier.chatbot}</p>
                    </div>
                  )}
                </div>
                <Link
                  href="/contact"
                  className="mt-8 inline-flex items-center gap-2 font-heading font-bold text-sm text-[#B12500] uppercase tracking-wide hover:gap-3 transition-all"
                >
                  {tier.cta} <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features grid */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-[1280px] mx-auto">
          <p className="label-text mb-4">What&apos;s Built In</p>
          <h2 className="font-heading font-bold text-5xl uppercase tracking-[-2px] text-[#1B1B1B] mb-12">
            Every Site Includes
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 border border-[#E5E5E5]">
            {builtInFeatures.map((f) => (
              <div key={f.title} className="border border-[#E5E5E5] p-10">
                <span className="w-3 h-3 bg-[#B12500] block mb-4" />
                <h3 className="font-heading font-bold text-lg uppercase text-[#1B1B1B] mb-3">{f.title}</h3>
                <p className="font-body text-sm text-[#737373] leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 bg-[#1B1B1B] text-white text-center">
        <div className="max-w-[1280px] mx-auto">
          <h2 className="font-heading font-bold text-[72px] leading-[0.9] tracking-[-4px] mb-8">
            Let&apos;s Build Something Great.
          </h2>
          <Link
            href="/contact"
            className="bg-[#B12500] text-white font-heading font-bold text-sm uppercase tracking-[1.4px] px-8 py-4 hover:bg-[#8f1d00] transition-colors"
          >
            Start Your Project
          </Link>
        </div>
      </section>
    </>
  );
}
