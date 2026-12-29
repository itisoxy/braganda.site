import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata = {
  title: "Pricing | Braganda",
  description: "Transparent, standardised pricing with bespoke options. No hidden fees, no surprises.",
};

const pricingCategories = [
  {
    category: "Web Development",
    tiers: [
      { name: "Starter Site", desc: "3-5 page custom-designed site", type: "Project", monthly: null, oneOff: 2000 },
      { name: "Growth Site", desc: "5-10 pages, custom design", type: "Project", monthly: null, oneOff: 4000 },
      { name: "Pro Site", desc: "10+ pages, brand-aligned custom build", type: "Project", monthly: null, oneOff: 7500 },
    ],
  },
  {
    category: "SEO",
    tiers: [
      { name: "Starter SEO", desc: "Local-focused, 1-5 services, on-page fundamentals", type: "Retainer", monthly: 500, oneOff: null },
      { name: "Growth SEO", desc: "All-site optimisation, technical fixes, content strategy", type: "Retainer", monthly: 1500, oneOff: null },
      { name: "Pro SEO", desc: "Deep technical SEO, large-site authority building", type: "Retainer", monthly: 3000, oneOff: null },
    ],
  },
  {
    category: "GEO",
    tiers: [
      { name: "Starter GEO", desc: "Structured content + entity work for local presence", type: "Retainer", monthly: 1000, oneOff: null },
      { name: "Growth GEO", desc: "Multi-topic GEO, advanced schema, regional targeting", type: "Retainer", monthly: 2000, oneOff: null },
      { name: "Pro GEO", desc: "Enterprise-style GEO program, multi-region", type: "Retainer", monthly: 4000, oneOff: null },
    ],
  },
  {
    category: "Landing Pages",
    tiers: [
      { name: "Single LP", desc: "Mobile-optimised, lead-focused landing page", type: "One-off", monthly: null, oneOff: 250 },
    ],
  },
  {
    category: "Chatbot",
    tiers: [
      { name: "Basic Chatbot", desc: "No-code AI chatbot (FAQ-based, lead capture)", type: "One-off", monthly: null, oneOff: 1000 },
      { name: "Mid-Market Chatbot", desc: "Custom AI chatbot with NLP, 2–3 workflows", type: "One-off", monthly: null, oneOff: 4000 },
      { name: "Enterprise Chatbot", desc: "Deep-custom AI chatbot, multiple integrations", type: "One-off", monthly: null, oneOff: 10000 },
      { name: "Chatbot Maintenance", desc: "Monthly upkeep, retraining, minor changes", type: "Retainer", monthly: 200, oneOff: null },
    ],
  },
  {
    category: "Web Management",
    tiers: [
      { name: "Lite Maintenance", desc: "Core updates, backups, uptime checks", type: "Retainer", monthly: 100, oneOff: null },
      { name: "Standard Maintenance", desc: "Core updates, security checks, 2 hours support", type: "Retainer", monthly: 250, oneOff: null },
      { name: "Premium Maintenance", desc: "Extended support, 5–8 updates/month", type: "Retainer", monthly: 500, oneOff: null },
      { name: "E-com / App", desc: "Security patches, 24/7 monitoring", type: "Retainer", monthly: 1000, oneOff: null },
    ],
  },
  {
    category: "Marketing Strategy",
    tiers: [
      { name: "Strategy", desc: "Bespoke growth strategy and planning", type: "Bespoke", monthly: null, oneOff: null },
    ],
  },
];

export default function PricingPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 px-6 bg-white">
        <div className="max-w-[1280px] mx-auto">
          <p className="label-text mb-6">Transparent Pricing</p>
          <h1 className="font-heading font-bold text-[72px] md:text-[96px] leading-[0.95] tracking-[-4px] text-[#1B1B1B] mb-8">
            Clear Pricing.<br />No Surprises<span className="text-[#B12500]">.</span>
          </h1>
          <p className="font-body text-xl text-[#737373] max-w-2xl leading-relaxed">
            Standardised tiers for predictable projects, bespoke quotes for complex ones. Every engagement starts with a free discovery call.
          </p>
        </div>
      </section>

      {/* Pricing tables */}
      <section className="py-16 px-6 bg-[#EFDED9]">
        <div className="max-w-[1280px] mx-auto space-y-12">
          {pricingCategories.map((cat) => (
            <div key={cat.category}>
              <h2 className="font-heading font-bold text-2xl uppercase tracking-[1px] text-[#1B1B1B] mb-4">
                {cat.category}
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-[#1B1B1B] text-white">
                      <th className="font-heading font-bold text-xs uppercase tracking-[2px] text-left px-6 py-4">Service</th>
                      <th className="font-heading font-bold text-xs uppercase tracking-[2px] text-left px-6 py-4">Description</th>
                      <th className="font-heading font-bold text-xs uppercase tracking-[2px] text-left px-6 py-4">Type</th>
                      <th className="font-heading font-bold text-xs uppercase tracking-[2px] text-right px-6 py-4">Monthly (£)</th>
                      <th className="font-heading font-bold text-xs uppercase tracking-[2px] text-right px-6 py-4">One-Off (£)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {cat.tiers.map((tier, i) => (
                      <tr key={tier.name} className={i % 2 === 0 ? "bg-white" : "bg-[#F3F3F3]"}>
                        <td className="font-heading font-bold text-sm text-[#1B1B1B] px-6 py-4">{tier.name}</td>
                        <td className="font-body text-sm text-[#737373] px-6 py-4 max-w-xs">{tier.desc}</td>
                        <td className="font-body text-sm px-6 py-4">
                          <span className={`px-2 py-0.5 text-xs font-heading font-bold uppercase tracking-[1px] ${
                            tier.type === "Retainer" ? "bg-[#EFDED9] text-[#B12500]" :
                            tier.type === "Project" || tier.type === "One-off" ? "bg-[#F3F3F3] text-[#1B1B1B]" :
                            "bg-[#1B1B1B] text-white"
                          }`}>
                            {tier.type}
                          </span>
                        </td>
                        <td className="font-heading font-bold text-sm text-right px-6 py-4">
                          {tier.monthly ? `£${tier.monthly.toLocaleString()}` : "—"}
                        </td>
                        <td className="font-heading font-bold text-sm text-right px-6 py-4">
                          {tier.oneOff ? `£${tier.oneOff.toLocaleString()}` :
                           tier.type === "Bespoke" ? "Bespoke" : "—"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Note */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="border border-[#E5E5E5] p-8">
            <span className="w-3 h-3 bg-[#B12500] block mb-4" />
            <h3 className="font-heading font-bold text-lg uppercase text-[#1B1B1B] mb-3">50/50 Payment</h3>
            <p className="font-body text-sm text-[#737373] leading-relaxed">50% on project start. 50% on delivery. No payment until you&apos;re satisfied with the result.</p>
          </div>
          <div className="border border-[#E5E5E5] p-8">
            <span className="w-3 h-3 bg-[#B12500] block mb-4" />
            <h3 className="font-heading font-bold text-lg uppercase text-[#1B1B1B] mb-3">No Hidden Fees</h3>
            <p className="font-body text-sm text-[#737373] leading-relaxed">What you see is what you pay. Scope changes are discussed openly before any additional work begins.</p>
          </div>
          <div className="border border-[#E5E5E5] p-8">
            <span className="w-3 h-3 bg-[#B12500] block mb-4" />
            <h3 className="font-heading font-bold text-lg uppercase text-[#1B1B1B] mb-3">30-Day Support</h3>
            <p className="font-body text-sm text-[#737373] leading-relaxed">Every project includes 30 days of post-launch support for adjustments, optimisations, and insights.</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 bg-[#1B1B1B] text-white text-center">
        <div className="max-w-[1280px] mx-auto">
          <h2 className="font-heading font-bold text-[72px] leading-[0.9] tracking-[-4px] mb-8">
            Not Sure Which Plan?
          </h2>
          <p className="font-body text-lg text-white/60 mb-8">Book a free 30-minute discovery call and we&apos;ll recommend the right package for your goals.</p>
          <Link
            href="/contact"
            className="bg-[#B12500] text-white font-heading font-bold text-sm uppercase tracking-[1.4px] px-8 py-4 hover:bg-[#8f1d00] transition-colors"
          >
            Book a Discovery Call
          </Link>
        </div>
      </section>
    </>
  );
}
