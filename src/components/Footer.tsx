import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#1B1B1B] text-white">
      <div className="max-w-[1280px] mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link href="/" className="font-heading font-bold text-2xl uppercase tracking-tight">
              Braganda
            </Link>
            <p className="mt-4 text-sm font-body text-white/60 leading-relaxed">
              Strategy, websites, SEO, GEO and paid media — built as one connected system for founders and brands ready to scale.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading font-bold text-xs uppercase tracking-[3.6px] text-[#B12500] mb-4">Services</h4>
            <ul className="space-y-2">
              {[
                { label: "Growth Shop", href: "/growth-shop" },
                { label: "Websites", href: "/services/websites" },
                { label: "SEO", href: "/about#services" },
                { label: "GEO", href: "/about#services" },
                { label: "Ads", href: "/about#services" },
                { label: "Marketing Strategy", href: "/about#services" },
              ].map((s) => (
                <li key={s.label}>
                  <Link href={s.href} className="text-sm font-body text-white/60 hover:text-white transition-colors">
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Who We Help */}
          <div>
            <h4 className="font-heading font-bold text-xs uppercase tracking-[3.6px] text-[#B12500] mb-4">Who We Help</h4>
            <ul className="space-y-2">
              {[
                { label: "SMEs", href: "/who-we-help/small-businesses" },
                { label: "Founders", href: "/who-we-help/founders" },
                { label: "Marketing Leaders", href: "/who-we-help/marketing-leaders" },
                { label: "VCs", href: "/who-we-help/vc" },
              ].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-sm font-body text-white/60 hover:text-white transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-heading font-bold text-xs uppercase tracking-[3.6px] text-[#B12500] mb-4">Company</h4>
            <ul className="space-y-2">
              {[
                { label: "About Us", href: "/about" },
                { label: "Portfolio", href: "/portfolio" },
                { label: "Pricing", href: "/pricing" },
                { label: "Blog", href: "/blog" },
                { label: "Contact", href: "/contact" },
                { label: "Free Audit", href: "/audit" },
                { label: "Privacy", href: "/privacy" },
              ].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-sm font-body text-white/60 hover:text-white transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs font-body text-white/40">
            © {new Date().getFullYear()} Braganda. All rights reserved.
          </p>
          <p className="text-xs font-body text-white/40">
            Registered in England &amp; Wales · braganda.co.uk
          </p>
        </div>
      </div>
    </footer>
  );
}
