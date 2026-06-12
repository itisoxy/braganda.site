import { GalleryGridBlock } from "@/components/ui/gallery-grid-block-shadcnui";
import Link from "next/link";

export const metadata = {
  title: "Portfolio | Braganda",
  description: "A selection of websites, campaigns and digital ecosystems we've built for ambitious brands.",
};

export default function PortfolioPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 px-6 bg-white">
        <div className="max-w-[1280px] mx-auto">
          <p className="label-text mb-6">Portfolio</p>
          <h1 className="font-heading font-bold text-[72px] md:text-[96px] leading-[0.95] tracking-[-4px] text-[#1B1B1B] mb-8">
            Our Latest<br />Creations<span className="text-[#B12500]">.</span>
          </h1>
          <p className="font-body text-xl text-[#737373] max-w-2xl leading-relaxed">
            A visual collection of our most recent work — each project crafted with intention, built for performance, and designed to grow.
          </p>
        </div>
      </section>

      {/* Gallery */}
      <GalleryGridBlock />

      {/* CTA */}
      <section className="py-24 px-6 bg-[#1B1B1B] text-white text-center">
        <div className="max-w-[1280px] mx-auto">
          <h2 className="font-heading font-bold text-[72px] leading-[0.9] tracking-[-4px] mb-8">
            Ready to Be Next?
          </h2>
          <Link
            href="/contact"
            className="bg-[#B12500] text-white font-heading font-bold text-sm uppercase tracking-[1.4px] px-8 py-4 hover:bg-[#8f1d00] transition-colors"
          >
            Start a Project
          </Link>
        </div>
      </section>
    </>
  );
}
