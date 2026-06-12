import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

type Props = {
  label: string;
  headline: string;
  subheadline: string;
  heroImage: string;
  painPoints: string[];
  offerings: { title: string; desc: string }[];
  quote?: string;
  ctaText: string;
};

export default function WhoWeHelpTemplate({
  label,
  headline,
  subheadline,
  heroImage,
  painPoints,
  offerings,
  quote,
  ctaText,
}: Props) {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-0 px-6 bg-white overflow-hidden">
        <div className="max-w-[1280px] mx-auto">
          <p className="label-text mb-6">{label}</p>
          <h1 className="font-heading font-bold text-[56px] md:text-[80px] leading-[0.95] tracking-[-3px] text-[#1B1B1B] mb-8 max-w-4xl">
            {headline}
          </h1>
          <p className="font-body text-xl text-[#737373] max-w-2xl leading-relaxed mb-12">
            {subheadline}
          </p>
          <div className="flex gap-4">
            <Link
              href="/contact"
              className="bg-[#B12500] text-white font-heading font-bold text-sm uppercase tracking-[1.4px] px-6 py-3 hover:bg-[#8f1d00] transition-colors flex items-center gap-2"
            >
              {ctaText} <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/pricing"
              className="border border-[#1B1B1B] text-[#1B1B1B] font-heading font-bold text-sm uppercase tracking-[1.4px] px-6 py-3 hover:bg-[#1B1B1B] hover:text-white transition-colors"
            >
              View Pricing
            </Link>
          </div>
        </div>
        <div
          className="mt-16 h-[480px] w-full bg-cover bg-center"
          style={{ backgroundImage: `url('${heroImage}')` }}
        />
      </section>

      {/* Pain points */}
      <section className="py-24 px-6 bg-[#EFDED9]">
        <div className="max-w-[1280px] mx-auto">
          <p className="label-text mb-6">The Reality</p>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <h2 className="font-heading font-bold text-5xl uppercase tracking-[-2px] text-[#1B1B1B]">
              Common Challenges<br />We Solve
            </h2>
            <ul className="space-y-4">
              {painPoints.map((p) => (
                <li key={p} className="flex items-start gap-4">
                  <span className="w-2 h-2 bg-[#B12500] flex-shrink-0 mt-2" />
                  <span className="font-body text-base text-[#241A1A] leading-relaxed">{p}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Offerings */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-[1280px] mx-auto">
          <p className="label-text mb-6">What We Deliver</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border border-[#E5E5E5]">
            {offerings.map((o) => (
              <div key={o.title} className="border border-[#E5E5E5] p-10">
                <h3 className="font-heading font-bold text-xl uppercase tracking-wide text-[#1B1B1B] mb-4">{o.title}</h3>
                <p className="font-body text-sm text-[#737373] leading-relaxed">{o.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quote / social proof */}
      {quote && (
        <section className="py-24 px-6 bg-[#1B1B1B]">
          <div className="max-w-[1280px] mx-auto text-center">
            <blockquote className="font-heading font-bold text-3xl md:text-5xl text-white leading-tight tracking-tight max-w-4xl mx-auto">
              &ldquo;{quote}&rdquo;
            </blockquote>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="py-24 px-6 bg-white text-center border-t border-[#E5E5E5]">
        <div className="max-w-[1280px] mx-auto">
          <h2 className="font-heading font-bold text-[60px] leading-[0.95] tracking-[-3px] text-[#1B1B1B] mb-8">
            Ready to Get Started?
          </h2>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              href="/contact"
              className="bg-[#B12500] text-white font-heading font-bold text-sm uppercase tracking-[1.4px] px-8 py-4 hover:bg-[#8f1d00] transition-colors"
            >
              {ctaText}
            </Link>
            <Link
              href="/audit"
              className="border border-[#B12500] text-[#B12500] font-heading font-bold text-sm uppercase tracking-[1.4px] px-8 py-4 hover:bg-[#B12500] hover:text-white transition-colors"
            >
              Get a Free Audit
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
