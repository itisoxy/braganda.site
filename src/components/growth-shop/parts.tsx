import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { gbp, type Service } from "@/lib/growth-shop/catalog";

export const h2 = "font-heading font-bold text-4xl md:text-5xl tracking-[-1.5px] md:tracking-[-2.4px] leading-[1.02] text-balance";

export function JsonLd({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export function Tick({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-3">
      <span className="w-2.5 h-2.5 bg-[#B12500] flex-shrink-0 mt-[7px]" aria-hidden />
      <span className="font-body text-base text-[#1B1B1B] leading-relaxed">{children}</span>
    </li>
  );
}

export function Faqs({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="border-t border-[#1B1B1B]">
      {items.map((f) => (
        <details key={f.q} className="group border-b border-[#E5E5E5]">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 [&::-webkit-details-marker]:hidden focus-visible:outline-2 focus-visible:outline-[#B12500]">
            <h3 className="font-heading font-bold text-lg text-[#1B1B1B] group-hover:text-[#B12500] transition-colors">{f.q}</h3>
            <span className="w-3 h-3 border-2 border-[#B12500] group-open:bg-[#B12500] flex-shrink-0" aria-hidden />
          </summary>
          <p className="font-body text-base text-[#5E5E5E] leading-relaxed pb-7 max-w-2xl">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export const faqSchema = (items: { q: string; a: string }[]) => ({
  "@type": "FAQPage",
  mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

export function ServiceCard({ s }: { s: Service }) {
  return (
    <article className="group relative flex flex-col bg-white border-t-4 border-[#1B1B1B] hover:border-[#B12500] focus-within:border-[#B12500] transition-colors p-8 lg:p-10">
      <h3 className="font-heading font-bold text-2xl leading-tight text-[#1B1B1B]">{s.name}</h3>
      <p className="font-heading font-bold text-5xl tracking-[-2px] text-[#B12500] mt-5">{gbp(s.price)}</p>
      <p className="font-body text-sm text-[#5E5E5E] mt-2">
        {s.payNow < s.price ? `${gbp(s.payNow)} now, ${gbp(s.price - s.payNow)} on completion` : "One payment"}. {s.delivery}.
      </p>
      <p className="font-body text-base text-[#5E5E5E] leading-relaxed mt-6">{s.problem}</p>
      <p className="font-body text-base font-medium text-[#1B1B1B] leading-relaxed mt-3 mb-6">{s.outcome}</p>
      <ul className="space-y-2 mb-8 border-t border-[#E5E5E5] pt-6">{s.highlights.map((x) => <Tick key={x}>{x}</Tick>)}</ul>
      <Link
        href={`/growth-shop/${s.slug}`}
        aria-label={`See what's included in the ${s.name}`}
        className="mt-auto inline-flex items-center justify-center gap-2 bg-[#1B1B1B] group-hover:bg-[#B12500] text-white font-heading font-bold text-sm uppercase tracking-[1.4px] px-6 py-4 transition-colors after:absolute after:inset-0"
      >
        View service <ArrowRight className="w-4 h-4" aria-hidden />
      </Link>
    </article>
  );
}
