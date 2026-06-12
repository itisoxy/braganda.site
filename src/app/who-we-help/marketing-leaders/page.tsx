import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata = {
  title: "For Marketing Leaders | Braganda",
  description: "More than an agency — a strategic extension of your team. Full-stack growth and brand execution for high-expectation marketing teams.",
};

export default function MarketingLeadersPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-24 px-6 bg-white">
        <div className="max-w-[1280px] mx-auto">
          <p className="label-text mb-6">Who We Help — Marketing Leaders</p>
          <h1 className="font-heading font-bold text-[64px] md:text-[80px] leading-[0.95] tracking-[-3px] text-[#1B1B1B] mb-8 max-w-4xl">
            More than an agency — a strategic extension of your team<span className="text-[#B12500]">.</span>
          </h1>
          <p className="font-body text-xl text-[#737373] max-w-2xl leading-relaxed mb-10">
            A full-stack growth &amp; brand engine for high-expectation teams.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="/audit" className="bg-[#B12500] text-white font-heading font-bold text-sm uppercase tracking-[1.4px] px-6 py-3 hover:bg-[#8f1d00] transition-colors flex items-center gap-2">
              Request Audit &amp; Proposal <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/contact" className="border border-[#1B1B1B] text-[#1B1B1B] font-heading font-bold text-sm uppercase tracking-[1.4px] px-6 py-3 hover:bg-[#1B1B1B] hover:text-white transition-colors">
              Talk to Our Team
            </Link>
          </div>
        </div>
      </section>

      {/* 3 pillars */}
      <section className="py-20 px-6 bg-[#EFDED9]">
        <div className="max-w-[1280px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border border-[#E5E5E5]/50">
            {[
              {
                num: "1",
                title: "Consistency & Cohesion",
                desc: "Across brand, messaging, digital presence and campaigns.",
              },
              {
                num: "2",
                title: "Performance + Accountability",
                desc: "Clear metrics, aligned KPI goals, data-driven execution.",
              },
              {
                num: "3",
                title: "Speed & Agility",
                desc: "Fast deployment, flexible support, no friction between strategy and execution.",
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

      {/* Full-stack capabilities */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <p className="label-text mb-4">What We Handle</p>
            <h2 className="font-heading font-bold text-5xl uppercase tracking-[-2px] text-[#1B1B1B] mb-6">
              A Full-Stack Growth &amp; Brand Engine
            </h2>
            <p className="font-body text-lg text-[#737373] leading-relaxed">
              Flexible packages — from project-based to retainer / subscription models.
            </p>
          </div>
          <ul className="space-y-3">
            {[
              "Full brand refresh or re-align for mature companies",
              "Website rebuilds or major updates — performance, UX, conversion-focus",
              "Content strategy and execution (copywriting, visuals, funnels)",
              "Paid acquisition campaigns + funnel + creative + strategy",
              "SEO & technical site health + ongoing optimisation",
              "Analytics, reporting & growth dashboards tied to real KPI outcomes",
              "Marketing ops support: Marketing stack alignment",
              "Fractional brand / creative leadership for your internal team",
              "Flexible packages: from project-based to retainer / subscription models",
            ].map((item) => (
              <li key={item} className="flex items-start gap-4">
                <span className="w-2 h-2 bg-[#B12500] flex-shrink-0 mt-2" />
                <span className="font-body text-base text-[#1B1B1B] leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* How we plug in */}
      <section className="py-20 px-6 bg-[#1B1B1B]">
        <div className="max-w-[1280px] mx-auto">
          <p className="font-body text-xs uppercase tracking-[3.6px] text-[#B12500] mb-4">Our Process</p>
          <h2 className="font-heading font-bold text-5xl uppercase tracking-[-2px] text-white mb-16">
            How We Plug In — Without Disrupting Your Flow
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-l border-white/10">
            {[
              { num: "1", title: "Align", desc: "We audit your brand, operations, KPIs and goals. Deep dive into what's working, what's broken, and what's holding you back." },
              { num: "2", title: "Architect", desc: "We plan a roadmap — quick wins, improvements, long-term brand + growth investments, aligned with your business cycles." },
              { num: "3", title: "Build & Execute", desc: "Our team handles branding, site, campaigns, assets, funnels — whatever you need, whenever you need it." },
              { num: "4", title: "Optimise & Scale", desc: "We monitor results, optimise, iterate, and scale as you grow — becoming the creative + performance backbone your marketing needs." },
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
            Ready to Build Something Better?
          </h2>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/audit" className="bg-[#B12500] text-white font-heading font-bold text-sm uppercase tracking-[1.4px] px-8 py-4 hover:bg-[#8f1d00] transition-colors">
              Request Audit &amp; Proposal
            </Link>
            <Link href="/contact" className="border border-[#B12500] text-[#B12500] font-heading font-bold text-sm uppercase tracking-[1.4px] px-8 py-4 hover:bg-[#B12500] hover:text-white transition-colors">
              Talk to Our Team
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
