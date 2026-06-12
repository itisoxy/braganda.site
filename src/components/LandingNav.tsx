import Link from "next/link";

export default function LandingNav() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-[#E5E5E5]">
      <div className="max-w-[1280px] mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="font-heading font-bold text-xl uppercase tracking-tight text-[#1B1B1B]">
          Braganda
        </Link>
        <Link
          href="/contact"
          className="bg-[#B12500] text-white font-heading font-bold text-sm uppercase tracking-[1.4px] px-5 py-2.5 hover:bg-[#8f1d00] transition-colors"
        >
          Get a Quote
        </Link>
      </div>
    </header>
  );
}
