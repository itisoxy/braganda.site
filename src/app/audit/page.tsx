"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";

export default function AuditPage() {
  const [form, setForm] = useState({ name: "", email: "", website: "", goals: "" });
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
          service: "Free Digital Audit",
          message: form.goals || `Audit requested for ${form.website}`,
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
      <section className="pt-32 pb-16 px-6 bg-white">
        <div className="max-w-[1280px] mx-auto">
          <p className="label-text mb-6">Free Digital Audit</p>
          <h1 className="font-heading font-bold text-[72px] md:text-[96px] leading-[0.95] tracking-[-4px] text-[#1B1B1B] mb-8 max-w-4xl">
            Find Out What&apos;s Holding You Back<span className="text-[#B12500]">.</span>
          </h1>
          <p className="font-body text-xl text-[#737373] max-w-2xl leading-relaxed">
            A free, no-obligation audit of your website and SEO. We&apos;ll give you a clear report with prioritised actions — no fluff, no sales pitch.
          </p>
        </div>
      </section>

      {/* What we audit — 2 featured cards + included text */}
      <section className="py-16 px-6 bg-[#EFDED9]">
        <div className="max-w-[1280px] mx-auto">
          <p className="label-text mb-8">What&apos;s Included</p>

          {/* 2 featured cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
            <div className="bg-white p-10 border-t-4 border-[#B12500]">
              <span className="w-3 h-3 bg-[#B12500] block mb-4" />
              <h3 className="font-heading font-bold text-xl uppercase text-[#1B1B1B] mb-3">Website Performance</h3>
              <p className="font-body text-base text-[#737373] leading-relaxed">
                Speed, Core Web Vitals, mobile experience and load time analysis.
              </p>
            </div>
            <div className="bg-white p-10 border-t-4 border-[#B12500]">
              <span className="w-3 h-3 bg-[#B12500] block mb-4" />
              <h3 className="font-heading font-bold text-xl uppercase text-[#1B1B1B] mb-3">SEO Health</h3>
              <p className="font-body text-base text-[#737373] leading-relaxed">
                Technical SEO, on-page optimisation gaps, and keyword visibility review.
              </p>
            </div>
          </div>

          {/* Additional items as text */}
          <div className="bg-white p-10">
            <p className="font-heading font-bold text-sm uppercase tracking-[2px] text-[#1B1B1B] mb-6">
              We also include, depending on the brief:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                {
                  title: "Conversion Audit",
                  desc: "Funnel review — where visitors drop off and what's blocking conversions.",
                },
                {
                  title: "Competitor Gap",
                  desc: "How you compare to 3 direct competitors in search and digital presence.",
                },
                {
                  title: "GEO Visibility",
                  desc: "Local and regional presence — are you showing up where it matters?",
                },
                {
                  title: "Paid Media Review",
                  desc: "If running ads: structure, targeting, and spend efficiency review.",
                },
              ].map((item) => (
                <div key={item.title} className="flex items-start gap-4">
                  <span className="w-2 h-2 bg-[#B12500] flex-shrink-0 mt-1.5" />
                  <div>
                    <h4 className="font-heading font-bold text-sm uppercase tracking-[1px] text-[#1B1B1B] mb-1">{item.title}</h4>
                    <p className="font-body text-sm text-[#737373] leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Form */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-[640px] mx-auto">
          <p className="label-text mb-4">Request Your Audit</p>
          <h2 className="font-heading font-bold text-4xl uppercase tracking-[-2px] text-[#1B1B1B] mb-8">
            Get Your Free Report
          </h2>
          {submitted ? (
            <div className="bg-[#EFDED9] p-12 text-center">
              <span className="w-6 h-6 bg-[#B12500] block mx-auto mb-6" />
              <h3 className="font-heading font-bold text-2xl uppercase text-[#1B1B1B] mb-4">Audit Request Received</h3>
              <p className="font-body text-[#737373]">We&apos;ll send your audit report within 2 business days.</p>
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
                <label className="font-heading font-bold text-xs uppercase tracking-[2px] text-[#1B1B1B] block mb-2">Website URL *</label>
                <input
                  required type="url" value={form.website}
                  onChange={(e) => setForm({ ...form, website: e.target.value })}
                  className="w-full border border-[#E5E5E5] px-4 py-3 font-body text-sm focus:outline-none focus:border-[#B12500]"
                  placeholder="https://yourwebsite.com"
                />
              </div>
              <div>
                <label className="font-heading font-bold text-xs uppercase tracking-[2px] text-[#1B1B1B] block mb-2">Main Goal</label>
                <textarea
                  rows={3} value={form.goals}
                  onChange={(e) => setForm({ ...form, goals: e.target.value })}
                  className="w-full border border-[#E5E5E5] px-4 py-3 font-body text-sm focus:outline-none focus:border-[#B12500] resize-none"
                  placeholder="What are you trying to improve? (e.g. more leads, better SEO, faster site)"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#B12500] text-white font-heading font-bold text-sm uppercase tracking-[1.4px] px-6 py-4 hover:bg-[#8f1d00] transition-colors flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading ? "Sending..." : <>Request Free Audit <ArrowRight className="w-4 h-4" /></>}
              </button>
              {error && (
                <p className="font-body text-sm text-[#B12500] text-center">{error}</p>
              )}
              <p className="font-body text-xs text-[#737373] text-center">
                No obligation. We&apos;ll send your report within 2 business days.
              </p>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
