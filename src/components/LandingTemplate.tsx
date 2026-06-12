"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

type Props = {
  industry: string;
  headline: string;
  subheadline: string;
  heroImage: string;
  painPoints: string[];
  benefits: { title: string; desc: string }[];
  socialProof?: string;
  packages: { name: string; price: string; features: string[]; featured?: boolean }[];
};

export default function LandingTemplate({
  industry,
  headline,
  subheadline,
  heroImage,
  painPoints,
  benefits,
  socialProof,
  packages,
}: Props) {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          service: industry,
        }),
      });

      if (!res.ok) throw new Error("Submission failed");
      setSubmitted(true);
    } catch {
      setError("Something went wrong. Please email us directly at hello@braganda.co.uk");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Hero */}
      <section
        className="relative pt-16 min-h-[90vh] flex items-center bg-cover bg-center"
        style={{ backgroundImage: `url('${heroImage}')` }}
      >
        <div className="absolute inset-0 bg-[#1B1B1B]/70" />
        <div className="relative z-10 max-w-[1280px] mx-auto px-6 py-24">
          <p className="label-text mb-6" style={{ color: "#DC3306" }}>{industry}</p>
          <h1 className="font-heading font-bold text-[56px] md:text-[80px] leading-[0.95] tracking-[-3px] text-white mb-8 max-w-3xl">
            {headline}
          </h1>
          <p className="font-body text-xl text-white/70 max-w-2xl leading-relaxed mb-12">
            {subheadline}
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="#contact"
              className="bg-[#B12500] text-white font-heading font-bold text-sm uppercase tracking-[1.4px] px-8 py-4 hover:bg-[#8f1d00] transition-colors flex items-center gap-2"
            >
              Get a Free Quote <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#packages"
              className="border border-white text-white font-heading font-bold text-sm uppercase tracking-[1.4px] px-8 py-4 hover:bg-white hover:text-[#1B1B1B] transition-colors"
            >
              View Packages
            </a>
          </div>
        </div>
      </section>

      {/* Pain points */}
      <section className="py-20 px-6 bg-[#EFDED9]">
        <div className="max-w-[1280px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <p className="label-text mb-4">Sound Familiar?</p>
              <h2 className="font-heading font-bold text-4xl uppercase tracking-[-2px] text-[#1B1B1B]">
                Common Problems<br />We Solve
              </h2>
            </div>
            <ul className="space-y-4">
              {painPoints.map((p) => (
                <li key={p} className="flex items-start gap-4 bg-white p-4">
                  <span className="w-2 h-2 bg-[#B12500] flex-shrink-0 mt-2" />
                  <span className="font-body text-base text-[#1B1B1B] leading-relaxed">{p}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-[1280px] mx-auto">
          <p className="label-text mb-6">What You Get</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border border-[#E5E5E5]">
            {benefits.map((b) => (
              <div key={b.title} className="border border-[#E5E5E5] p-10">
                <span className="w-3 h-3 bg-[#B12500] block mb-4" />
                <h3 className="font-heading font-bold text-xl uppercase text-[#1B1B1B] mb-3">{b.title}</h3>
                <p className="font-body text-sm text-[#737373] leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Packages */}
      <section id="packages" className="py-20 px-6 bg-[#EFDED9]">
        <div className="max-w-[1280px] mx-auto">
          <p className="label-text mb-6">Pricing</p>
          <h2 className="font-heading font-bold text-4xl uppercase tracking-[-2px] text-[#1B1B1B] mb-12">
            Simple, Transparent Pricing
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-0">
            {packages.map((pkg) => (
              <div
                key={pkg.name}
                className={`p-10 flex flex-col justify-between ${
                  pkg.featured ? "bg-white border-t-4 border-[#B12500]" : "bg-[#F3F3F3]"
                }`}
              >
                <div>
                  {pkg.featured && (
                    <span className="inline-block bg-[#B12500] text-white text-xs font-heading font-bold uppercase tracking-[1.4px] px-3 py-1 mb-4">
                      Recommended
                    </span>
                  )}
                  <h3 className="font-heading font-bold text-2xl uppercase text-[#1B1B1B] mb-2">{pkg.name}</h3>
                  <p className="font-heading font-bold text-2xl text-[#B12500] mb-6">{pkg.price}</p>
                  <ul className="space-y-3">
                    {pkg.features.map((f) => (
                      <li key={f} className="flex items-start gap-3">
                        <Check className="w-4 h-4 text-[#B12500] flex-shrink-0 mt-0.5" />
                        <span className="font-body text-sm text-[#1B1B1B]">{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <a
                  href="#contact"
                  className="mt-8 inline-flex items-center gap-2 font-heading font-bold text-sm text-[#B12500] uppercase tracking-wide hover:gap-3 transition-all"
                >
                  Get Started <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social proof */}
      {socialProof && (
        <section className="py-20 px-6 bg-[#1B1B1B]">
          <div className="max-w-[1280px] mx-auto text-center">
            <blockquote className="font-heading font-bold text-3xl md:text-5xl text-white leading-tight tracking-tight max-w-4xl mx-auto">
              &ldquo;{socialProof}&rdquo;
            </blockquote>
          </div>
        </section>
      )}

      {/* Contact form */}
      <section id="contact" className="py-20 px-6 bg-white">
        <div className="max-w-[640px] mx-auto">
          <p className="label-text mb-4">Get a Free Quote</p>
          <h2 className="font-heading font-bold text-4xl uppercase tracking-[-2px] text-[#1B1B1B] mb-8">
            Let&apos;s Talk About Your Project
          </h2>
          {submitted ? (
            <div className="bg-[#EFDED9] p-12 text-center">
              <span className="w-6 h-6 bg-[#B12500] block mx-auto mb-6" />
              <h3 className="font-heading font-bold text-2xl uppercase text-[#1B1B1B] mb-4">Message Sent!</h3>
              <p className="font-body text-[#737373]">We&apos;ll be in touch within 24 hours.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="font-heading font-bold text-xs uppercase tracking-[2px] text-[#1B1B1B] block mb-2">Name *</label>
                  <input
                    required type="text" value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full border border-[#E5E5E5] px-4 py-3 font-body text-sm focus:outline-none focus:border-[#B12500]"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="font-heading font-bold text-xs uppercase tracking-[2px] text-[#1B1B1B] block mb-2">Email *</label>
                  <input
                    required type="email" value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full border border-[#E5E5E5] px-4 py-3 font-body text-sm focus:outline-none focus:border-[#B12500]"
                    placeholder="your@email.com"
                  />
                </div>
              </div>
              <div>
                <label className="font-heading font-bold text-xs uppercase tracking-[2px] text-[#1B1B1B] block mb-2">Phone</label>
                <input
                  type="tel" value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full border border-[#E5E5E5] px-4 py-3 font-body text-sm focus:outline-none focus:border-[#B12500]"
                  placeholder="+44 7000 000000"
                />
              </div>
              <div>
                <label className="font-heading font-bold text-xs uppercase tracking-[2px] text-[#1B1B1B] block mb-2">Tell Us About Your Business</label>
                <textarea
                  rows={4} value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full border border-[#E5E5E5] px-4 py-3 font-body text-sm focus:outline-none focus:border-[#B12500] resize-none"
                  placeholder="What does your business do and what are you looking for?"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#B12500] text-white font-heading font-bold text-sm uppercase tracking-[1.4px] px-6 py-4 hover:bg-[#8f1d00] transition-colors flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading ? "Sending..." : <>Get My Free Quote <ArrowRight className="w-4 h-4" /></>}
              </button>
              {error && (
                <p className="font-body text-sm text-[#B12500] text-center">{error}</p>
              )}
            </form>
          )}
        </div>
      </section>
    </>
  );
}
