import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata = {
  title: "For Founders | Braganda",
  description: "Get a ready-to-go website, brand kit, messaging and visual identity — without needing to spend months or manage multiple freelancers.",
};

export default function FoundersPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-24 px-6 bg-white">
        <div className="max-w-[1280px] mx-auto">
          <p className="label-text mb-6">Who We Help — Founders</p>
          <h1 className="font-heading font-bold text-[64px] md:text-[80px] leading-[0.95] tracking-[-3px] text-[#1B1B1B] mb-8 max-w-4xl">
            Built for founders who know their digital presence should be doing more<span className="text-[#B12500]">.</span>
          </h1>
          <p className="font-body text-xl text-[#737373] max-w-2xl leading-relaxed mb-10">
            From pre-launch positioning to scaling your first 1,000 customers — we build the digital infrastructure that makes growth compound.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="/contact" className="bg-[#B12500] text-white font-heading font-bold text-sm uppercase tracking-[1.4px] px-6 py-3 hover:bg-[#8f1d00] transition-colors flex items-center gap-2">
              Book a Founder Call <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/audit" className="border border-[#1B1B1B] text-[#1B1B1B] font-heading font-bold text-sm uppercase tracking-[1.4px] px-6 py-3 hover:bg-[#1B1B1B] hover:text-white transition-colors">
              Free Audit
            </Link>
          </div>
        </div>
      </section>

      {/* What we do */}
      <section className="py-20 px-6 bg-[#EFDED9]">
        <div className="max-w-[1280px] mx-auto">
          <p className="label-text mb-4">What We Do</p>
          <h2 className="font-heading font-bold text-5xl uppercase tracking-[-2px] text-[#1B1B1B] mb-12">
            How We Help Founders
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0 border border-[#E5E5E5]/50">
            {[
              {
                title: "Get Clarity",
                desc: "Get a ready-to-go website, brand kit, messaging and visual identity — without needing to spend months or manage multiple freelancers.",
              },
              {
                title: "Save Time & Stress",
                desc: "We create a brand identity and positioning that makes you stand out — so you attract early customers or investors.",
              },
              {
                title: "Launch Fast",
                desc: "We handle everything: strategy, design, copy, execution — so you focus on building your product.",
              },
              {
                title: "Look Investment-Ready",
                desc: "We help polish your brand so you present confidently when pitching to investors.",
              },
            ].map((item) => (
              <div key={item.title} className="border border-[#E5E5E5]/50 bg-white p-10">
                <span className="w-3 h-3 bg-[#B12500] block mb-4" />
                <h3 className="font-heading font-bold text-xl uppercase text-[#1B1B1B] mb-3">{item.title}</h3>
                <p className="font-body text-sm text-[#737373] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-[1280px] mx-auto">
          <p className="label-text mb-4">The Process</p>
          <h2 className="font-heading font-bold text-5xl uppercase tracking-[-2px] text-[#1B1B1B] mb-12">
            How It Works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-l border-[#E5E5E5]">
            {[
              { num: "1", title: "Discovery & Strategy", desc: "Understand your vision, market, audience, and goals." },
              { num: "2", title: "Brand Build", desc: "Positioning, messaging, visual identity." },
              { num: "3", title: "Digital Launch", desc: "Website, funnel, launch assets." },
              { num: "4", title: "Growth & Support", desc: "Optional ongoing brand ops or marketing support." },
            ].map((step) => (
              <div key={step.num} className="border-r border-[#E5E5E5] p-10">
                <span className="font-heading font-bold text-[56px] leading-none text-[#1B1B1B]/10 block mb-6">{step.num}</span>
                <h3 className="font-heading font-bold text-lg uppercase text-[#1B1B1B] mb-3">{step.title}</h3>
                <p className="font-body text-sm text-[#737373] leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 bg-[#1B1B1B] text-white text-center">
        <div className="max-w-[1280px] mx-auto">
          <h2 className="font-heading font-bold text-[72px] leading-[0.9] tracking-[-4px] mb-8">
            Ready to Get Started?
          </h2>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/contact" className="bg-[#B12500] text-white font-heading font-bold text-sm uppercase tracking-[1.4px] px-8 py-4 hover:bg-[#8f1d00] transition-colors">
              Book a Founder Call
            </Link>
            <Link href="/audit" className="border border-white text-white font-heading font-bold text-sm uppercase tracking-[1.4px] px-8 py-4 hover:bg-white hover:text-[#1B1B1B] transition-colors">
              Get a Free Audit
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
