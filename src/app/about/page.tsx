import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata = {
  title: "About Us | Braganda",
  description: "We bridge the gap between traditional agencies and in-house teams — aligning data, strategy, branding, and execution for scaling businesses.",
};

const services = [
  { label: "Website Development" },
  { label: "Website Strategy" },
  { label: "Website Management" },
  { label: "UX / UI Design" },
  { label: "Local SEO Strategy" },
  { label: "Cross-Region SEO Strategy" },
  { label: "Content Development" },
  { label: "Local GEO Strategy" },
  { label: "Cross-Region GEO Strategy" },
  { label: "Ads Set Up" },
  { label: "Complex Ads Set Up" },
  { label: "Ads Management" },
  { label: "Funnel Builds" },
  { label: "Training" },
  { label: "CRM + Automation Integration" },
  { label: "Branding Services" },
  { label: "Brand Voice & Messaging" },
  { label: "Consulting" },
  { label: "Chatbot Development", highlight: true },
  { label: "Dashboard Development" },
  { label: "Go-To Market Strategy" },
  { label: "Marketing Strategy" },
];

const values = [
  { title: "Clarity Over Complexity", body: "We translate marketing into plain business outcomes. No jargon, no fluff — just clear strategy and measurable results." },
  { title: "Systems Thinking", body: "We build ecosystems, not islands. Every website, campaign, and dashboard is designed to work as one connected growth engine." },
  { title: "Embedded Partnership", body: "We operate as an extension of your team — embedded at board level, not handed off to account managers." },
  { title: "Accountability First", body: "We track what matters. Every engagement comes with clear KPIs, reporting infrastructure, and a bias towards outcome." },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-24 px-6 bg-white">
        <div className="max-w-[1280px] mx-auto">
          <p className="label-text mb-6">About Us</p>
          <h1 className="font-heading font-bold text-[72px] md:text-[96px] leading-[0.95] tracking-[-4px] text-[#1B1B1B] mb-8 max-w-4xl">
            Strategic Growth for Founders &amp; Market Leaders<span className="text-[#B12500]">.</span>
          </h1>
          <p className="font-body text-xl text-[#737373] max-w-2xl leading-relaxed">
            Braganda bridges the gap between traditional agencies and in-house teams. We align data, strategy, branding, and execution for businesses ready to scale — not just deliver campaigns.
          </p>
        </div>
      </section>

      {/* Image */}
      <div
        className="h-[500px] w-full bg-cover bg-center"
        style={{ backgroundImage: "url('/bg-atmospheric.png')" }}
      />

      {/* What sets us apart */}
      <section className="py-24 px-6 bg-[#EFDED9]">
        <div className="max-w-[1280px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <p className="label-text mb-4">What Sets Us Apart</p>
              <h2 className="font-heading font-bold text-5xl uppercase tracking-[-2px] text-[#1B1B1B] mb-6">
                End-to-End<br />Expertise
              </h2>
              <p className="font-body text-lg text-[#5E5E5E] leading-relaxed">
                We don't just deliver campaigns — we engineer systems that connect your website, SEO, GEO targeting, and paid media to perform as one cohesive growth engine. Embedded consulting at board level, process building, and team training for sustainability.
              </p>
              <Link
                href="/contact"
                className="mt-8 inline-flex items-center gap-2 bg-[#B12500] text-white font-heading font-bold text-sm uppercase tracking-[1.4px] px-6 py-3 hover:bg-[#8f1d00] transition-colors"
              >
                Work With Us <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {values.map((v) => (
                <div key={v.title} className="bg-white p-8">
                  <h3 className="font-heading font-bold text-base uppercase tracking-wide text-[#1B1B1B] mb-3">{v.title}</h3>
                  <p className="font-body text-sm text-[#737373] leading-relaxed">{v.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Our Services — text icon grid */}
      <section id="services" className="py-24 px-6 bg-white">
        <div className="max-w-[1280px] mx-auto">
          <p className="label-text mb-4">Our Capabilities</p>
          <h2 className="font-heading font-bold text-5xl uppercase tracking-[-2px] text-[#1B1B1B] mb-4">
            Our Services
          </h2>
          <p className="font-body text-lg text-[#737373] mb-12 max-w-xl">
            A full-stack growth engine — from strategy and brand to build and performance.
          </p>

          <div className="flex flex-wrap gap-3 mb-16">
            {services.map((s) => {
              const websiteServices = ["Website Development", "Website Strategy", "Website Management"];
              const isLinked = websiteServices.includes(s.label);
              const className = `border px-5 py-3 font-heading font-bold text-sm uppercase tracking-[1px] transition-colors duration-200 ${
                s.highlight
                  ? "border-[#B12500] text-[#B12500] hover:bg-[#B12500] hover:text-white"
                  : isLinked
                  ? "border-[#E5E5E5] text-[#1B1B1B] hover:text-[#B12500] hover:border-[#B12500] cursor-pointer"
                  : "border-[#E5E5E5] text-[#1B1B1B] cursor-default"
              }`;
              return isLinked ? (
                <Link key={s.label} href="/services/websites" className={className}>
                  {s.label}
                </Link>
              ) : (
                <span key={s.label} className={className}>
                  {s.label}
                </span>
              );
            })}
          </div>

          {/* CTA */}
          <div className="border-t border-[#E5E5E5] pt-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h3 className="font-heading font-bold text-2xl uppercase text-[#1B1B1B] mb-2">Not sure what you need?</h3>
              <p className="font-body text-base text-[#737373]">Contact us and tell us about your goals — we'll recommend the right services for your business.</p>
            </div>
            <Link
              href="/contact"
              className="flex-shrink-0 bg-[#B12500] text-white font-heading font-bold text-sm uppercase tracking-[1.4px] px-8 py-4 hover:bg-[#8f1d00] transition-colors flex items-center gap-2"
            >
              Contact Us <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 bg-[#1B1B1B] text-white text-center">
        <div className="max-w-[1280px] mx-auto">
          <h2 className="font-heading font-bold text-[72px] leading-[0.9] tracking-[-4px] mb-8">
            Ready to Scale Smarter?
          </h2>
          <Link
            href="/contact"
            className="bg-[#B12500] text-white font-heading font-bold text-sm uppercase tracking-[1.4px] px-8 py-4 hover:bg-[#8f1d00] transition-colors"
          >
            Book a Consultation
          </Link>
        </div>
      </section>
    </>
  );
}
