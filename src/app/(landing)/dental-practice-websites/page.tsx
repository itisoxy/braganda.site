import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

export const metadata = {
  title: "Dental Practice Website Design | Braganda",
  description: "Websites designed to build patient confidence and fill your appointment book with private patients.",
};

const portfolioExamples = [
  { src: "/portfolio-abby-dental.png", title: "Dental Practice Website", desc: "Patient-focused website designed to showcase treatments and attract new patient enquiries." },
  { src: "/portfolio-downton-dentistry.png", title: "Dental Practice Website", desc: "Treatment-focused website designed to build trust and convert visitors into consultation bookings." },
];

export default function DentalLandingPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Minimal sticky bar */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-[#E5E5E5] h-14 flex items-center justify-between px-6">
        <Link href="/" className="font-heading font-bold text-lg uppercase tracking-tight text-[#1B1B1B]">Braganda</Link>
        <a href="#contact" className="bg-[#B12500] text-white font-heading font-bold text-xs uppercase tracking-[1.4px] px-4 py-2 hover:bg-[#8f1d00] transition-colors">Get a Quote</a>
      </div>

      {/* Hero — text only */}
      <section className="pt-32 pb-24 px-6">
        <div className="max-w-[1280px] mx-auto">
          <p className="label-text mb-6">Dental Practices</p>
          <h1 className="font-heading font-bold text-[64px] md:text-[96px] leading-[0.92] tracking-[-4px] text-[#1B1B1B] mb-8 max-w-5xl">
            Fill your appointment book with the right patients.
          </h1>
          <p className="font-body text-xl text-[#737373] max-w-2xl leading-relaxed mb-4">
            We build professional, conversion-focused websites for dental practices that rank locally, build patient trust, and turn website visitors into booked appointments.
          </p>
          <p className="font-heading font-bold text-lg text-[#B12500] mb-10">Professional websites from £2,000.</p>
          <div className="flex flex-wrap gap-4">
            <a href="#contact" className="bg-[#B12500] text-white font-heading font-bold text-sm uppercase tracking-[1.4px] px-8 py-4 hover:bg-[#8f1d00] transition-colors flex items-center gap-2">
              Get in Touch Now <ArrowRight className="w-4 h-4" />
            </a>
            <Link href="/audit" className="border border-[#1B1B1B] text-[#1B1B1B] font-heading font-bold text-sm uppercase tracking-[1.4px] px-8 py-4 hover:bg-[#1B1B1B] hover:text-white transition-colors">
              Get a Free Audit
            </Link>
          </div>
        </div>
      </section>

      {/* Portfolio */}
      <section className="py-16 px-6 bg-[#F3F3F3]">
        <div className="max-w-[1280px] mx-auto">
          <p className="label-text mb-8">Some of Our Websites</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl">
            {portfolioExamples.map((ex, i) => (
              <div key={i} className="bg-white border border-[#E5E5E5]">
                <img src={ex.src} alt={ex.title} className="w-full h-48 object-cover object-top" />
                <div className="p-6">
                  <h3 className="font-heading font-bold text-lg uppercase text-[#1B1B1B] mb-2">{ex.title}</h3>
                  <p className="font-body text-sm text-[#737373]">{ex.desc}</p>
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

      {/* Why most dental websites don't work */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h2 className="font-heading font-bold text-4xl uppercase tracking-[-2px] text-[#1B1B1B] mb-6">
              Why Most Dental Websites Don&apos;t Work
            </h2>
            <p className="font-body text-base text-[#737373] mb-6">Most Businesses Rely On:</p>
            <ul className="space-y-3 mb-8">
              {["Outdated Designs", "Basic Template Websites", "Unclear Treatment Pages"].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="w-2 h-2 bg-[#B12500] flex-shrink-0 mt-2" />
                  <span className="font-body text-base text-[#1B1B1B]">{item}</span>
                </li>
              ))}
            </ul>
            <p className="font-body text-base text-[#737373] leading-relaxed">
              But today, patients compare several practices before booking a consultation. Your website is often the first impression they have of your practice.
            </p>
          </div>
          <div className="bg-[#EFDED9] p-10">
            <h3 className="font-heading font-bold text-2xl uppercase text-[#1B1B1B] mb-4">
              Your Website Should Build Patient Confidence
            </h3>
            <p className="font-body text-base text-[#737373] mb-6">When someone is considering dental treatment, they want to feel confident choosing the right practice. Your website should showcase:</p>
            <ul className="space-y-3">
              {["Treatment Information", "Before and after results", "Patient Testimonials", "Consultation Booking Option"].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="w-2 h-2 bg-[#B12500] flex-shrink-0 mt-2" />
                  <span className="font-body text-sm text-[#1B1B1B]">{item}</span>
                </li>
              ))}
            </ul>
            <p className="font-body text-sm text-[#737373] mt-4">So when a patient visits your website, they immediately feel comfortable booking a consultation.</p>
          </div>
        </div>
      </section>

      {/* Built to convert */}
      <section className="py-20 px-6 bg-[#1B1B1B]">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="font-heading font-bold text-3xl uppercase tracking-[-1px] text-white mb-2">We Create</h2>
            <h3 className="font-heading font-bold text-4xl uppercase tracking-[-2px] text-[#B12500] mb-8">Websites Designed to Win Higher Value Patients</h3>
            <ul className="space-y-4">
              {["Modern, dental practice design", "Treatment pages for key services", "Consultation booking form", "Patient Testimonials", "Local SEO structure", "Fast loading speeds"].map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <Check className="w-4 h-4 text-[#B12500] flex-shrink-0" />
                  <span className="font-body text-base text-white/80">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-heading font-bold text-xl uppercase text-white mb-4">Perfect For</h3>
            <ul className="space-y-3 mb-6">
              {["Private dental practices", "Cosmetic dentists", "Implant specialists", "Invisalign providers", "Specialist dental clinics"].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="w-2 h-2 bg-[#B12500] flex-shrink-0 mt-2" />
                  <span className="font-body text-sm text-white/70">{item}</span>
                </li>
              ))}
            </ul>
            <p className="font-body text-sm text-white/50">Practices looking to attract more private patients.</p>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-[1280px] mx-auto">
          <p className="label-text mb-4">Our Process</p>
          <div className="grid grid-cols-1 md:grid-cols-5 border-l border-[#E5E5E5]">
            {[
              { num: "1", title: "Discovery", desc: "We learn about your practice and the treatments you offer." },
              { num: "2", title: "Design & Copy", desc: "We design your website and structure treatment pages to encourage consultations." },
              { num: "3", title: "Strategy & Roadmap", desc: "We plan how your website should guide visitors towards consultations." },
              { num: "4", title: "Development & Launch", desc: "Your website is built and launched. Most dental websites launch within 3–4 weeks." },
              { num: "5", title: "Growth & Optimisation", desc: "Analytics setup and performance improvements." },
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

      {/* Investment + contact */}
      <section id="contact" className="py-20 px-6 bg-[#EFDED9]">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <p className="label-text mb-4">Investment</p>
            <h2 className="font-heading font-bold text-4xl uppercase tracking-[-2px] text-[#1B1B1B] mb-4">Professional Dental Websites from £2,000</h2>
            <p className="font-body text-base text-[#737373] mb-6">Depending on:</p>
            <ul className="space-y-3">
              {["Number of Pages", "Treatment Sections", "Booking Integrations", "Additional Marketing Services"].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="w-2 h-2 bg-[#B12500] flex-shrink-0 mt-2" />
                  <span className="font-body text-sm text-[#1B1B1B]">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-white p-10">
            <h3 className="font-heading font-bold text-2xl uppercase text-[#1B1B1B] mb-2">Ready for Your Website?</h3>
            <p className="font-body text-sm text-[#737373] mb-6">Get in touch and we&apos;ll come back within 24 hours.</p>
            <div className="space-y-4">
              <a href="mailto:hello@braganda.co.uk" className="w-full bg-[#B12500] text-white font-heading font-bold text-sm uppercase tracking-[1.4px] px-6 py-4 hover:bg-[#8f1d00] transition-colors flex items-center justify-center gap-2">
                Get in Touch Now <ArrowRight className="w-4 h-4" />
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
