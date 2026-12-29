"use client";

import { useEffect, useRef, useState } from "react";
import type { Field } from "@/lib/growth-shop/catalog";

const input = "w-full bg-white border border-[#8A8A8A] px-4 py-3 font-body text-base text-[#1B1B1B] focus:outline-2 focus:outline-[#B12500] focus:border-[#B12500]";

export default function OnboardingForm({ questions, service, delivery }: { questions: Field[]; service: string; delivery: string }) {
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState("");
  const doneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (state === "done") doneRef.current?.focus();
  }, [state]);

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const answers = Object.fromEntries(new FormData(e.currentTarget));
    setState("sending");
    setError("");
    try {
      const res = await fetch("/api/growth-shop/onboarding", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ answers }) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      const w = window as unknown as { dataLayer?: unknown[] };
      (w.dataLayer = w.dataLayer || []).push({ event: "onboarding_complete", service });
      setState("done");
    } catch (err) {
      setError((err instanceof Error && err.message) || "Your answers didn't send. They are still here, so please try again.");
      setState("idle");
    }
  };

  if (state === "done") {
    return (
      <div ref={doneRef} tabIndex={-1} className="bg-[#EFDED9] p-8 md:p-12 outline-none">
        <h2 className="font-heading font-bold text-3xl tracking-[-1px] text-[#1B1B1B]">We have your answers</h2>
        <p className="font-body text-lg text-[#1B1B1B] mt-4 leading-relaxed">We will email you if anything is missing. Your delivery time is {delivery}.</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-8">
      {questions.map((q) => {
        const props = { id: q.id, name: q.id, required: q.required, className: input, "aria-describedby": q.help ? `${q.id}-help` : undefined };
        return (
          <div key={q.id}>
            <label htmlFor={q.id} className="block font-heading font-bold text-lg text-[#1B1B1B] mb-2">
              {q.label} {!q.required && <span className="font-body font-normal text-sm text-[#5E5E5E]">(optional)</span>}
            </label>
            {q.help && <p id={`${q.id}-help`} className="font-body text-sm text-[#5E5E5E] mb-3">{q.help}</p>}
            {q.type === "textarea" ? (
              <textarea {...props} rows={4} maxLength={5000} />
            ) : q.type === "select" ? (
              <select {...props} defaultValue="">
                <option value="" disabled>Choose one</option>
                {q.options!.map((o) => <option key={o}>{o}</option>)}
              </select>
            ) : (
              <input {...props} type="text" inputMode={q.type === "url" ? "url" : undefined} maxLength={500} />
            )}
          </div>
        );
      })}
      {error && <p role="alert" className="font-body text-base text-[#B12500]">{error}</p>}
      <button type="submit" disabled={state === "sending"} className="w-full md:w-auto bg-[#B12500] text-white font-heading font-bold text-sm uppercase tracking-[1.4px] px-8 py-4 hover:bg-[#8f1d00] transition-colors disabled:opacity-60">
        {state === "sending" ? "Sending…" : "Send my answers"}
      </button>
    </form>
  );
}
