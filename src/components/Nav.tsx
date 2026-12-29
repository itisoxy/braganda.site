"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";

const navItems = [
  { label: "Growth Shop", href: "/growth-shop" },
  { label: "Services", href: "/about#services", children: [
    { label: "All Services", href: "/about#services" },
    { label: "Websites", href: "/services/websites" },
    { label: "Portfolio", href: "/portfolio" },
  ]},
  { label: "Who We Help", href: "/who-we-help/small-businesses", children: [
    { label: "SMEs", href: "/who-we-help/small-businesses" },
    { label: "Founders", href: "/who-we-help/founders" },
    { label: "Marketing Leaders", href: "/who-we-help/marketing-leaders" },
    { label: "VCs", href: "/who-we-help/vc" },
  ]},
  { label: "Pricing", href: "/pricing" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Nav() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleMouseEnter = (label: string) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setOpenDropdown(label);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setOpenDropdown(null);
    }, 250);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-[#E5E5E5]">
      <div className="max-w-[1280px] mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="font-heading font-bold text-xl tracking-tight text-[#1B1B1B] uppercase">
          Braganda
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-5 xl:gap-8">
          {navItems.map((item) => (
            <div
              key={item.label}
              className="relative"
              onMouseEnter={() => item.children && handleMouseEnter(item.label)}
              onMouseLeave={() => item.children && handleMouseLeave()}
            >
              <Link
                href={item.href}
                className={`flex items-center gap-1 whitespace-nowrap text-sm font-medium font-heading tracking-wide uppercase transition-colors ${
                  pathname.startsWith(item.href) ? "text-[#B12500]" : "text-[#1B1B1B] hover:text-[#B12500]"
                }`}
              >
                {item.label}
                {item.children && (
                  <ChevronDown
                    className={`w-3 h-3 transition-transform duration-200 ${openDropdown === item.label ? "rotate-180" : ""}`}
                  />
                )}
              </Link>

              {item.children && (
                <div
                  className={`absolute top-full left-0 mt-2 w-52 bg-white border border-[#E5E5E5] shadow-lg transition-all duration-200 ${
                    openDropdown === item.label
                      ? "opacity-100 translate-y-0 pointer-events-auto"
                      : "opacity-0 -translate-y-1 pointer-events-none"
                  }`}
                >
                  {item.children.map((child) => (
                    <Link
                      key={child.label}
                      href={child.href}
                      className="block px-4 py-3 text-sm font-body text-[#1B1B1B] hover:bg-[#EFDED9] hover:text-[#B12500] transition-colors border-b border-[#E5E5E5] last:border-0"
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden lg:flex items-center gap-4">
          <Link
            href="/audit"
            className="whitespace-nowrap text-sm font-heading font-semibold uppercase tracking-wide text-[#B12500] hover:underline"
          >
            Free Audit
          </Link>
          <Link
            href="/contact"
            className="whitespace-nowrap bg-[#B12500] text-white text-sm font-heading font-bold uppercase tracking-wide px-5 py-2.5 hover:bg-[#8f1d00] transition-colors"
          >
            Start a Project
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          className="lg:hidden p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-[#E5E5E5] px-6 py-4 flex flex-col gap-4">
          {navItems.map((item) => (
            <div key={item.label}>
              <Link
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="block font-heading font-bold text-sm uppercase tracking-wide text-[#1B1B1B] py-1"
              >
                {item.label}
              </Link>
              {item.children && (
                <div className="pl-4 mt-1 flex flex-col gap-1">
                  {item.children.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      onClick={() => setMobileOpen(false)}
                      className="text-sm font-body text-[#737373] hover:text-[#B12500] py-0.5"
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
          <Link
            href="/contact"
            onClick={() => setMobileOpen(false)}
            className="mt-2 bg-[#B12500] text-white text-sm font-heading font-bold uppercase tracking-wide px-5 py-3 text-center"
          >
            Start a Project
          </Link>
        </div>
      )}
    </header>
  );
}
