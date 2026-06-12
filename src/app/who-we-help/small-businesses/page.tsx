import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata = {
  title: "For Small Businesses | Braganda",
  description: "We help SMBs attract customers, boost bookings, and scale affordably with websites and marketing built for real results.",
};

export default function SmallBusinessesPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-24 px-6 bg-white">
        <div className="max-w-[1280px] mx-auto">
          <p className="label-text mb-6">Who We Help — SMEs</p>
          <h1 className="font-heading font-bold text-[64px] md:text-[80px] leading-[0.95] tracking-[-3px] text-[#1B1B1B] mb-8 max-w-4xl">
            For small businesses needing websites that convert more leads without breaking the bank<span className="text-[#B12500]">.</span>
          </h1>
          <p className="font-body text-xl text-[#737373] max-w-2xl leading-relaxed mb-10">
            We help SMBs attract customers, boost bookings, and scale affordably with brand, websites, and marketing support built for real results.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="/contact" className="bg-[#B12500] text-white font-heading font-bold text-sm uppercase tracking-[1.4px] px-6 py-3 hover:bg-[#8f1d00] transition-colors flex items-center gap-2">
              Start Growing Today <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/audit" className="border border-[#1B1B1B] text-[#1B1B1B] font-heading font-bold text-sm uppercase tracking-[1.4px] px-6 py-3 hover:bg-[#1B1B1B] hover:text-white transition-colors">
              Get a Free Audit
            </Link>
          </div>
        </div>
      </section>

      {/* The small business reality */}
      <section className="py-20 px-6 bg-[#EFDED9]">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <p className="label-text mb-4">The Reality</p>
            <h2 className="font-heading font-bold text-5xl uppercase tracking-[-2px] text-[#1B1B1B] mb-6">
              The Small Business Reality
            </h2>
            <p className="font-body text-lg text-[#5E5E5E] leading-relaxed mb-8">
              Great owners don&apos;t always have great websites. And that kills leads, sales, and growth.
            </p>
            <p className="font-heading font-bold text-xl text-[#B12500] leading-relaxed">
              A strong website and smart marketing can 10x your leads — starting today.
            </p>
          </div>
          <div>
            <ul className="space-y-4">
              {[
                "Your site looks outdated or doesn't load fast.",
                "Customers bounce before booking or buying.",
                "Messaging feels generic, not compelling.",
                "Marketing and SEO basics are missing.",
                "You waste time tweaking instead of running the business.",
                "No clear funnel means lost revenue every day.",
              ].map((p) => (
                <li key={p} className="flex items-start gap-4 bg-white p-5">
                  <span className="w-2 h-2 bg-[#B12500] flex-shrink-0 mt-2" />
                  <span className="font-body text-base text-[#1B1B1B] leading-relaxed">{p}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* What small businesses need most */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-[1280px] mx-auto">
          <p className="label-text mb-4">What We Deliver</p>
          <h2 className="font-heading font-bold text-5xl uppercase tracking-[-2px] text-[#1B1B1B] mb-12">
            What Small Businesses Need the Most
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border border-[#E5E5E5]">
            {[
              {
                num: "1",
                title: "Lead Generating Websites",
                desc: "Fast, mobile-ready sites that turn visitors into customers.",
              },
              {
                num: "2",
                title: "Clear, Consistent Branding",
                desc: "Simple messaging that stands out in your market.",
              },
              {
                num: "3",
                title: "Less Hassle for You",
                desc: "We handle setup, SEO, and tweaks so you focus on operations.",
              },
            ].map((item) => (
              <div key={item.num} className="border border-[#E5E5E5] p-10">
                <span className="font-heading font-bold text-5xl text-[#B12500]/20 block mb-4">{item.num}</span>
                <h3 className="font-heading font-bold text-xl uppercase text-[#1B1B1B] mb-3">{item.title}</h3>
                <p className="font-body text-sm text-[#737373] leading-relaxed">{item.desc}</p>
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
              Start Growing Today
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
