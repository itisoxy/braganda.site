"use client";

import { useState } from "react";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", company: "", service: "", message: "" });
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
        body: JSON.stringify(form),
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
          <p className="label-text mb-6">Get In Touch</p>
          <h1 className="font-heading font-bold text-[72px] md:text-[96px] leading-[0.95] tracking-[-4px] text-[#1B1B1B] mb-8">
            Let&apos;s Build<br />Something<span className="text-[#B12500]">.</span>
          </h1>
          <p className="font-body text-xl text-[#737373] max-w-2xl leading-relaxed">
            Tell us about your project. We&apos;ll respond within 24 hours with a clear scope and next steps — no sales pitch.
          </p>
        </div>
      </section>

      {/* Form + Info */}
      <section className="py-16 px-6 bg-[#EFDED9]">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Form */}
          <div className="bg-white p-12">
            {submitted ? (
              <div className="text-center py-12">
                <span className="w-6 h-6 bg-[#B12500] block mx-auto mb-6" />
                <h2 className="font-heading font-bold text-3xl uppercase text-[#1B1B1B] mb-4">Message Sent</h2>
                <p className="font-body text-[#737373]">We&apos;ll be in touch within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <h2 className="font-heading font-bold text-2xl uppercase text-[#1B1B1B] mb-8">Start a Project</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="font-heading font-bold text-xs uppercase tracking-[2px] text-[#1B1B1B] block mb-2">Name *</label>
                    <input
                      required
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full border border-[#E5E5E5] px-4 py-3 font-body text-sm focus:outline-none focus:border-[#B12500]"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="font-heading font-bold text-xs uppercase tracking-[2px] text-[#1B1B1B] block mb-2">Email *</label>
                    <input
                      required
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full border border-[#E5E5E5] px-4 py-3 font-body text-sm focus:outline-none focus:border-[#B12500]"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>
                <div>
                  <label className="font-heading font-bold text-xs uppercase tracking-[2px] text-[#1B1B1B] block mb-2">Company</label>
                  <input
                    type="text"
                    value={form.company}
                    onChange={(e) => setForm({ ...form, company: e.target.value })}
                    className="w-full border border-[#E5E5E5] px-4 py-3 font-body text-sm focus:outline-none focus:border-[#B12500]"
                    placeholder="Company name"
                  />
                </div>
                <div>
                  <label className="font-heading font-bold text-xs uppercase tracking-[2px] text-[#1B1B1B] block mb-2">Service Needed</label>
                  <select
                    value={form.service}
                    onChange={(e) => setForm({ ...form, service: e.target.value })}
                    className="w-full border border-[#E5E5E5] px-4 py-3 font-body text-sm focus:outline-none focus:border-[#B12500] bg-white"
                  >
                    <option value="">Select a service</option>
                    <option>Website Development</option>
                    <option>SEO</option>
                    <option>GEO</option>
                    <option>Ads</option>
                    <option>Marketing Strategy</option>
                    <option>Full Growth Package</option>
                    <option>Not Sure — Need Advice</option>
                  </select>
                </div>
                <div>
                  <label className="font-heading font-bold text-xs uppercase tracking-[2px] text-[#1B1B1B] block mb-2">Message *</label>
                  <textarea
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full border border-[#E5E5E5] px-4 py-3 font-body text-sm focus:outline-none focus:border-[#B12500] resize-none"
                    placeholder="Tell us about your project, goals, and timeline..."
                  />
                </div>
                {error && (
                  <p className="font-body text-sm text-[#B12500]">{error}</p>
                )}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#B12500] text-white font-heading font-bold text-sm uppercase tracking-[1.4px] px-6 py-4 hover:bg-[#8f1d00] transition-colors flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {loading ? "Sending..." : <> Send Message <ArrowRight className="w-4 h-4" /></>}
                </button>
              </form>
            )}
          </div>

          {/* Info */}
          <div className="flex flex-col gap-10">
            <div>
              <p className="label-text mb-4">What Happens Next</p>
              <ol className="space-y-6">
                {[
                  "We review your message and respond within 24 hours.",
                  "We schedule a free 30-minute discovery call.",
                  "You receive a clear scope document within 48 hours.",
                  "We agree on scope, sign off, and get started.",
                ].map((step, i) => (
                  <li key={i} className="flex gap-4">
                    <span className="font-heading font-bold text-2xl text-[#B12500] opacity-30 w-8 flex-shrink-0">{String(i + 1).padStart(2, "0")}</span>
                    <p className="font-body text-base text-[#1B1B1B] leading-relaxed pt-1">{step}</p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="space-y-4 pt-8 border-t border-[#1B1B1B]/10">
              <a href="mailto:hello@braganda.co.uk" className="flex items-center gap-3 font-body text-sm text-[#1B1B1B] hover:text-[#B12500] transition-colors">
                <Mail className="w-4 h-4 text-[#B12500]" />
                hello@braganda.co.uk
              </a>
              <span className="flex items-center gap-3 font-body text-sm text-[#737373]">
                <MapPin className="w-4 h-4 text-[#B12500]" />
                United Kingdom
              </span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
