import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

export const metadata = {
  title: "HVAC Website Design | Braganda",
  description: "Professional websites for HVAC specialists that showcase your expertise and turn Google searches into booked service calls and installation enquiries.",
};

const portfolioExamples = [
  { src: "/portfolio-bc-conversions.png", title: "Driveway Installation", desc: "Lead-generation website designed to showcase completed driveways and generate local installation enquiries." },
  { src: "/portfolio-aesthetics-central.png", title: "Air Conditioning", desc: "Designed to generate installation and servicing enquiries from homeowners and businesses searching locally." },
  { src: "/portfolio-downton-dentistry.png", title: "Loft Conversion Company", desc: "Project portfolio website designed to showcase loft transformations and convert homeowners planning an extension." },
];

export default function HVACLandingPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Minimal sticky bar */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-[#E5E5E5] h-14 flex items-center justify-between px-6">
        <Link href="/" className="font-heading font-bold text-lg uppercase tracking-tight text-[#1B1B1B]">Braganda</Link>
        <a href="#contact" className="bg-[#B12500] text-white font-heading font-bold text-xs uppercase tracking-[1.4px] px-4 py-2 hover:bg-[#8f1d00] transition-colors">Get a Quote</a>
      </div>

      {/* Hero — text only, large font */}
      <section className="pt-32 pb-24 px-6">
        <div className="max-w-[1280px] mx-auto">
          <p className="label-text mb-6">For Premium Heating, Cooling &amp; Ventilation Companies</p>
          <h1 className="font-heading font-bold text-[64px] md:text-[96px] leading-[0.92] tracking-[-4px] text-[#1B1B1B] mb-8 max-w-5xl">
            If your HVAC business delivers reliability, performance, and precision, your website should do the same.
          </h1>
          <p className="font-body text-xl text-[#737373] max-w-2xl leading-relaxed mb-4">
            We create websites for HVAC specialists that showcase your expertise and turn Google searches into booked service calls and installation enquiries.
          </p>
          <p className="font-heading font-bold text-lg text-[#B12500] mb-10">Professional websites from £2,000.</p>
          <div className="flex flex-wrap gap-4">
            <a href="#contact" className="bg-[#B12500] text-white font-heading font-bold text-sm uppercase tracking-[1.4px] px-8 py-4 hover:bg-[#8f1d00] transition-colors flex items-center gap-2">
              Book a Call <ArrowRight className="w-4 h-4" />
            </a>
            <Link href="/audit" className="border border-[#1B1B1B] text-[#1B1B1B] font-heading font-bold text-sm uppercase tracking-[1.4px] px-8 py-4 hover:bg-[#1B1B1B] hover:text-white transition-colors">
              Get a Free Audit
            </Link>
          </div>
        </div>
      </section>

      {/* Portfolio examples */}
      <section className="py-16 px-6 bg-[#F3F3F3]">
        <div className="max-w-[1280px] mx-auto">
          <p className="label-text mb-8">Some of Our Websites</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {portfolioExamples.map((ex) => (
              <div key={ex.title} className="bg-white border border-[#E5E5E5]">
                <img src={ex.src} alt={ex.title} className="w-full h-48 object-cover object-top" />
                <div className="p-6">
                  <h3 className="font-heading font-bold text-lg uppercase text-[#1B1B1B] mb-2">{ex.title}</h3>
                  <p className="font-body text-sm text-[#737373] leading-relaxed">{ex.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8">
            <Link href="/portfolio" className="inline-flex items-center gap-2 font-heading font-bold text-sm uppercase tracking-[1.4px] text-[#B12500] hover:gap-3 transition-all">
              View Our Portfolio <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why most trade websites don't work */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h2 className="font-heading font-bold text-4xl uppercase tracking-[-2px] text-[#1B1B1B] mb-6">
              Why Most Trade Websites Don&apos;t Work
            </h2>
            <p className="font-body text-base text-[#737373] mb-6">Most Trades Rely On:</p>
            <ul className="space-y-3 mb-8">
              {["Word of Mouth", "Outdated templates", "Poorly written copy and low-quality images"].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="w-2 h-2 bg-[#B12500] flex-shrink-0 mt-2" />
                  <span className="font-body text-base text-[#1B1B1B]">{item}</span>
                </li>
              ))}
            </ul>
            <p className="font-body text-base text-[#737373] leading-relaxed">
              But today&apos;s customers search online before they call. If your website looks dated or confusing, they&apos;ll scroll to the next company.
            </p>
          </div>
          <div className="bg-[#EFDED9] p-10">
            <h3 className="font-heading font-bold text-2xl uppercase text-[#1B1B1B] mb-4">
              Your Website Should Run Like Your Systems — Efficient &amp; High-Performing
            </h3>
            <p className="font-body text-base text-[#737373] mb-6">
              When property owners invest £5k–£50k in climate control solutions, they want proof of reliability. Your website should showcase:
            </p>
            <ul className="space-y-3">
              {["Installation projects and case studies", "Energy-efficient systems and technology", "Real customer testimonials", "Transparent service and maintenance packages"].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="w-2 h-2 bg-[#B12500] flex-shrink-0 mt-2" />
                  <span className="font-body text-sm text-[#1B1B1B]">{item}</span>
                </li>
              ))}
            </ul>
            <p className="font-body text-sm text-[#737373] mt-4">We build websites that make customers confident to choose you.</p>
          </div>
        </div>
      </section>

      {/* HVAC built to convert */}
      <section className="py-20 px-6 bg-[#1B1B1B]">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="font-heading font-bold text-4xl uppercase tracking-[-2px] text-white mb-8">
              HVAC Websites Built to Convert
            </h2>
            <ul className="space-y-4">
              {[
                "Service & installation pages that convert",
                "Project portfolios and performance case studies",
                "Local SEO structure for service area ranking",
                "Fast loading and mobile-first design",
                "Easy enquiry and booking forms",
              ].map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <Check className="w-4 h-4 text-[#B12500] flex-shrink-0" />
                  <span className="font-body text-base text-white/80">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-heading font-bold text-xl uppercase text-white mb-4">Perfect For</h3>
            <ul className="space-y-3">
              {[
                "Air conditioning installers",
                "Heating engineers",
                "Ventilation and ducting specialists",
                "Energy-efficient HVAC contractors",
                "Commercial HVAC maintenance companies",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="w-2 h-2 bg-[#B12500] flex-shrink-0 mt-2" />
                  <span className="font-body text-sm text-white/70">{item}</span>
                </li>
              ))}
            </ul>
            <p className="font-body text-sm text-white/50 mt-6">If winning one new project can be worth £10k+, your website should look and perform at that standard.</p>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-[1280px] mx-auto">
          <p className="label-text mb-4">Our Process</p>
          <div className="grid grid-cols-1 md:grid-cols-5 border-l border-[#E5E5E5]">
            {[
              { num: "1", title: "Discovery", desc: "We understand your clients, your work and projects." },
              { num: "2", title: "Design & Copy", desc: "We build visuals + persuasive copy that speaks to your ideal customers." },
              { num: "3", title: "Strategy & Roadmap", desc: "Each page is structured to attract, educate, and convert." },
              { num: "4", title: "Development & Launch", desc: "Your high-performance HVAC website goes live — typically within 2–3 weeks." },
              { num: "5", title: "Growth & Optimisation", desc: "Post-launch optimisation, lead tracking, and conversion improvements." },
            ].map((step) => (
              <div key={step.num} className="border-r border-[#E5E5E5] p-8">
                <span className="font-heading font-bold text-[48px] leading-none text-[#1B1B1B]/10 block mb-4">{step.num}</span>
                <h3 className="font-heading font-bold text-base uppercase text-[#1B1B1B] mb-2">{step.title}</h3>
                <p className="font-body text-sm text-[#737373] leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Investment */}
      <section className="py-20 px-6 bg-[#EFDED9]">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <p className="label-text mb-4">Investment</p>
            <h2 className="font-heading font-bold text-4xl uppercase tracking-[-2px] text-[#1B1B1B] mb-4">
              Professional HVAC Websites Start from £2,000
            </h2>
            <p className="font-body text-base text-[#737373] mb-6">Depending on:</p>
            <ul className="space-y-3">
              {["Number of service and project pages", "Portfolio or case study integration", "Booking or CRM integrations", "Additional marketing support"].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="w-2 h-2 bg-[#B12500] flex-shrink-0 mt-2" />
                  <span className="font-body text-sm text-[#1B1B1B]">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div id="contact" className="bg-white p-10">
            <h3 className="font-heading font-bold text-2xl uppercase text-[#1B1B1B] mb-6">Get a Free Quote</h3>
            <p className="font-body text-sm text-[#737373] mb-6">Tell us about your HVAC business and we&apos;ll come back within 24 hours.</p>
            <div className="space-y-4">
              <a href="mailto:hello@braganda.co.uk" className="w-full bg-[#B12500] text-white font-heading font-bold text-sm uppercase tracking-[1.4px] px-6 py-4 hover:bg-[#8f1d00] transition-colors flex items-center justify-center gap-2">
                Email Us <ArrowRight className="w-4 h-4" />
              </a>
              <Link href="/contact" className="w-full border border-[#1B1B1B] text-[#1B1B1B] font-heading font-bold text-sm uppercase tracking-[1.4px] px-6 py-4 hover:bg-[#1B1B1B] hover:text-white transition-colors flex items-center justify-center">
                Use Contact Form
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
