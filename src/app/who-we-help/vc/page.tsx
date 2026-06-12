import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata = {
  title: "For VCs & Investors | Braganda",
  description: "We help venture capital firms accelerate portfolio value — sharper companies, better positioning, stronger pitches.",
};

export default function VCPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-24 px-6 bg-white">
        <div className="max-w-[1280px] mx-auto">
          <p className="label-text mb-6">Who We Help — VCs</p>
          <h1 className="font-heading font-bold text-[64px] md:text-[80px] leading-[0.95] tracking-[-3px] text-[#1B1B1B] mb-8 max-w-4xl">
            Accelerate portfolio value — one company at a time<span className="text-[#B12500]">.</span>
          </h1>
          <p className="font-body text-xl text-[#737373] max-w-2xl leading-relaxed mb-10">
            We partner with VC firms to give portfolio companies the digital infrastructure they need to grow — fast, at scale, and without the usual agency overhead.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="/contact" className="bg-[#B12500] text-white font-heading font-bold text-sm uppercase tracking-[1.4px] px-6 py-3 hover:bg-[#8f1d00] transition-colors flex items-center gap-2">
              Explore Partnership Models <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/audit" className="border border-[#1B1B1B] text-[#1B1B1B] font-heading font-bold text-sm uppercase tracking-[1.4px] px-6 py-3 hover:bg-[#1B1B1B] hover:text-white transition-colors">
              Free Audit
            </Link>
          </div>
        </div>
      </section>

      {/* What investors need */}
      <section className="py-20 px-6 bg-[#EFDED9]">
        <div className="max-w-[1280px] mx-auto">
          <p className="label-text mb-4">What Investors Need</p>
          <h2 className="font-heading font-bold text-5xl uppercase tracking-[-2px] text-[#1B1B1B] mb-12">
            What Investors Need the Most
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border border-[#E5E5E5]/50">
            {[
              {
                num: "1",
                title: "Sharper, More Investable Companies",
                desc: "Better positioning = stronger pitches, faster traction, higher valuation.",
              },
              {
                num: "2",
                title: "Portfolio-Wide Consistency",
                desc: "Clear messaging across multiple companies strengthens your fund's reputation.",
              },
              {
                num: "3",
                title: "Reduced Hands-On Support",
                desc: "We take the operational load off so your team stays focused on the big outcomes.",
              },
            ].map((item) => (
              <div key={item.num} className="border border-[#E5E5E5]/50 bg-white p-10">
                <span className="font-heading font-bold text-5xl text-[#B12500]/20 block mb-4">{item.num}</span>
                <h3 className="font-heading font-bold text-xl uppercase text-[#1B1B1B] mb-3">{item.title}</h3>
                <p className="font-body text-base text-[#737373] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partnership capabilities */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <p className="label-text mb-4">The Braganda Partnership</p>
            <h2 className="font-heading font-bold text-5xl uppercase tracking-[-2px] text-[#1B1B1B] mb-6">
              How We Support Investors
            </h2>
            <p className="font-body text-lg text-[#737373] leading-relaxed">
              We work across your portfolio — from positioning upgrades to go-to-market execution — giving every company the digital foundation it needs to grow.
            </p>
          </div>
          <ul className="space-y-3">
            {[
              "Portfolio brand & positioning upgrades",
              "Founder pitch deck rewrites & design",
              "Website redesigns & copy",
              "Messaging frameworks that make companies investable",
              "GTM strategy & go-to-market enablement",
              "Paid acquisition and funnel setup",
              "Product + brand storytelling",
              "Ongoing creative support for multiple companies",
              "Deal-flow landing pages and digital assets for your fund",
            ].map((item) => (
              <li key={item} className="flex items-start gap-4">
                <span className="w-2 h-2 bg-[#B12500] flex-shrink-0 mt-2" />
                <span className="font-body text-base text-[#1B1B1B] leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 px-6 bg-[#1B1B1B]">
        <div className="max-w-[1280px] mx-auto">
          <p className="font-body text-xs uppercase tracking-[3.6px] text-[#B12500] mb-4">Our Process</p>
          <h2 className="font-heading font-bold text-5xl uppercase tracking-[-2px] text-white mb-16">
            Our Process
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-l border-white/10">
            {[
              { num: "1", title: "Assess", desc: "We audit each company's brand, website, messaging, funnels and GTM foundation." },
              { num: "2", title: "Prioritise", desc: "We create a tiered roadmap: highest-impact fixes → fast wins → long-term upgrades." },
              { num: "3", title: "Transform", desc: "Brand, positioning, websites, funnels, design systems and decks built to scale." },
              { num: "4", title: "Enable Growth", desc: "Ongoing support through product launches, paid acquisition and investor milestones." },
            ].map((step) => (
              <div key={step.num} className="border-r border-white/10 p-10">
                <span className="font-heading font-bold text-[56px] leading-none text-white/10 block mb-6">{step.num}</span>
                <h3 className="font-heading font-bold text-lg uppercase text-white mb-3">{step.title}</h3>
                <p className="font-body text-sm text-white/60 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 bg-white text-center border-t border-[#E5E5E5]">
        <div className="max-w-[1280px] mx-auto">
          <h2 className="font-heading font-bold text-[60px] leading-[0.95] tracking-[-3px] text-[#1B1B1B] mb-8">
            Let&apos;s Increase Portfolio Value.
          </h2>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/contact" className="bg-[#B12500] text-white font-heading font-bold text-sm uppercase tracking-[1.4px] px-8 py-4 hover:bg-[#8f1d00] transition-colors">
              Explore Partnership Models
            </Link>
            <Link href="/audit" className="border border-[#B12500] text-[#B12500] font-heading font-bold text-sm uppercase tracking-[1.4px] px-8 py-4 hover:bg-[#B12500] hover:text-white transition-colors">
              Get a Free Audit
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
