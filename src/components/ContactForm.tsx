"use client";

import { FormEvent, useState } from "react";
import { AlertCircle, ArrowRight, CheckCircle2, Info } from "lucide-react";

const INDUSTRIES = [
  "Real Estate",
  "Education & Admissions",
  "Service Business",
  "Healthcare & Clinics",
  "Hospitality",
  "Other",
];

type SubmitState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "success"; message: string }
  | { status: "unconfigured"; message: string }
  | { status: "error"; message: string };

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [industry, setIndustry] = useState("");
  const [requirements, setRequirements] = useState("");
  const [preferredMeetingTime, setPreferredMeetingTime] = useState("");
  const [state, setState] = useState<SubmitState>({ status: "idle" });

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setState({ status: "submitting" });

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          company,
          industry,
          requirements,
          preferredMeetingTime,
        }),
      });
      const data = await res.json();

      if (res.ok && data.ok) {
        setState({ status: "success", message: data.message });
        setName("");
        setEmail("");
        setCompany("");
        setIndustry("");
        setRequirements("");
        setPreferredMeetingTime("");
        return;
      }

      if (res.status === 503 && data.configured === false) {
        setState({ status: "unconfigured", message: data.message });
        return;
      }

      setState({
        status: "error",
        message: data.message || "Unable to submit your request right now.",
      });
    } catch {
      setState({
        status: "error",
        message: "Network error while contacting the submission service.",
      });
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mt-8 space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-xs font-bold uppercase tracking-wider text-slate-200"
          >
            Name *
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className="mt-2 w-full rounded-xl border border-amber-300/25 bg-[#0b0e18]/85 px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:border-amber-300 focus:outline-none focus:ring-2 focus:ring-amber-300/20"
          />
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-xs font-bold uppercase tracking-wider text-slate-200"
          >
            Business Email *
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className="mt-2 w-full rounded-xl border border-amber-300/25 bg-[#0b0e18]/85 px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:border-amber-300 focus:outline-none focus:ring-2 focus:ring-amber-300/20"
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-company"
            className="block text-xs font-bold uppercase tracking-wider text-slate-200"
          >
            Company *
          </label>
          <input
            id="contact-company"
            type="text"
            required
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Your organisation name"
            className="mt-2 w-full rounded-xl border border-amber-300/25 bg-[#0b0e18]/85 px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:border-amber-300 focus:outline-none focus:ring-2 focus:ring-amber-300/20"
          />
        </div>

        <div>
          <label
            htmlFor="contact-industry"
            className="block text-xs font-bold uppercase tracking-wider text-slate-200"
          >
            Industry *
          </label>
          <select
            id="contact-industry"
            required
            value={industry}
            onChange={(e) => setIndustry(e.target.value)}
            className="mt-2 w-full rounded-xl border border-amber-300/25 bg-[#0b0e18] px-4 py-3 text-sm text-white focus:border-amber-300 focus:outline-none focus:ring-2 focus:ring-amber-300/20"
          >
            <option value="">Select industry</option>
            {INDUSTRIES.map((ind) => (
              <option key={ind} value={ind}>
                {ind}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-meeting"
          className="block text-xs font-bold uppercase tracking-wider text-slate-200"
        >
          Preferred meeting time
        </label>
        <input
          id="contact-meeting"
          type="text"
          value={preferredMeetingTime}
          onChange={(e) => setPreferredMeetingTime(e.target.value)}
          placeholder="e.g. Weekdays 2:00 PM – 5:00 PM IST (or your timezone)"
          className="mt-2 w-full rounded-xl border border-amber-300/25 bg-[#0b0e18]/85 px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:border-amber-300 focus:outline-none focus:ring-2 focus:ring-amber-300/20"
        />
      </div>

      <div>
        <label
          htmlFor="contact-requirements"
          className="block text-xs font-bold uppercase tracking-wider text-slate-200"
        >
          Requirements *
        </label>
        <textarea
          id="contact-requirements"
          rows={4}
          required
          value={requirements}
          onChange={(e) => setRequirements(e.target.value)}
          placeholder="Tell us about your incoming calls, common customer enquiries, languages, and appointment booking needs..."
          className="mt-2 w-full rounded-xl border border-amber-300/25 bg-[#0b0e18]/85 px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:border-amber-300 focus:outline-none focus:ring-2 focus:ring-amber-300/20"
        />
      </div>

      {state.status === "success" && (
        <div
          role="status"
          className="flex items-start gap-3 rounded-2xl border border-emerald-400/35 bg-emerald-500/15 p-4 text-sm text-emerald-100"
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-300" />
          <p>{state.message}</p>
        </div>
      )}

      {state.status === "unconfigured" && (
        <div
          role="status"
          className="flex items-start gap-3 rounded-2xl border border-amber-300/40 bg-amber-400/10 p-4 text-sm text-amber-100"
        >
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-amber-300" />
          <div className="space-y-2">
            <p className="font-semibold text-white">Live server delivery not connected yet</p>
            <p className="text-xs leading-relaxed text-amber-100/90">
              {state.message}
            </p>
            <a
              href={`mailto:bileksa.ai@gmail.com?subject=${encodeURIComponent(
                `BILEKSA Private Demo Request — ${company || "Business Enquiry"}`
              )}&body=${encodeURIComponent(
                `Name: ${name}\nBusiness Email: ${email}\nCompany: ${company}\nIndustry: ${industry}\nPreferred Meeting Time: ${preferredMeetingTime || "Flexible"}\n\nRequirements:\n${requirements}`
              )}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/40 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-white/20 transition-colors"
            >
              <span>Send via email app to bileksa.ai@gmail.com</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      )}

      {state.status === "error" && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-2xl border border-rose-400/35 bg-rose-500/15 p-4 text-sm text-rose-100"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-300" />
          <p>{state.message}</p>
        </div>
      )}

      <button
        type="submit"
        disabled={state.status === "submitting"}
        className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full bileksa-gradient-bg px-7 py-4 text-sm font-semibold text-white shadow-[0_14px_30px_-10px_rgba(37,99,235,0.55)] transition-all hover:-translate-y-0.5 disabled:opacity-60"
      >
        <span>
          {state.status === "submitting"
            ? "SENDING REQUEST..."
            : "BOOK A PRIVATE AI DEMO"}
        </span>
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
      </button>
    </form>
  );
}
