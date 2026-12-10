import type { Metadata } from "next";
import Image from "next/image";
import { CalendarClock, Mail, PhoneCall } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact — Book a Private AI Demo",
  description:
    "Tell BILEKSA how your business handles incoming calls today and request a private 24/7 AI Voice Agent demonstration.",
};

export default function ContactPage() {
  return (
    <div className="bg-gradient-to-b from-[#F5F9FF]/80 via-white to-[#F8F7FC]/60 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Messaging & Supporting Visual */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-blue-700 ring-1 ring-slate-900/8">
                <PhoneCall className="h-3.5 w-3.5" />
                <span>Get in Touch</span>
              </span>
              <h1 className="text-4xl font-extrabold tracking-tight text-[#121629] sm:text-5xl">
                LET&apos;S TALK ABOUT YOUR BUSINESS.
              </h1>
              <p className="text-base leading-relaxed text-[#434960]">
                Tell us how your business handles incoming calls today. Let&apos;s explore how an
                AI voice agent could support your operations.
              </p>
            </div>

            <div className="overflow-hidden rounded-[2rem] border border-slate-900/8 bg-white p-2 shadow-[0_24px_60px_-20px_rgba(18,22,41,0.12)]">
              <Image
                src="/images/hero-frame-3.jpg"
                alt="Executive speaking smoothly during a BILEKSA AI Voice Agent call"
                width={1408}
                height={768}
                priority
                className="aspect-[16/10] w-full rounded-[1.5rem] object-cover object-left"
              />
              <div className="p-4">
                <div className="text-sm font-bold text-[#121629]">
                  Private 1-on-1 AI Voice Walkthrough
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#434960]">
                  See how incoming calls are answered, how enquiries are handled from verified
                  business facts, and how appointments or site visits reach your team.
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-900/8 bg-white p-5 space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#6c738d]">
                <CalendarClock className="h-4 w-4 text-violet-600" />
                <span>What We Cover in a Private Demo</span>
              </div>
              <ul className="space-y-1.5 text-sm text-[#434960]">
                <li>• Mapping your missed-call hours and frequent customer questions</li>
                <li>• Reviewing live voice flow architectures like ESTARA &amp; Adamas AI</li>
                <li>• Planning lead capture, appointment booking, and human handoff</li>
              </ul>
              <div className="border-t border-slate-900/8 pt-3 mt-3 flex items-center justify-between text-sm">
                <span className="text-[#6c738d]">Direct email</span>
                <a
                  href="mailto:bileksa.ai@gmail.com"
                  className="inline-flex items-center gap-1.5 font-semibold text-blue-600 hover:text-violet-700 transition-colors"
                >
                  <Mail className="h-4 w-4" />
                  <span>bileksa.ai@gmail.com</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Private Demo Form */}
          <div className="lg:col-span-7">
            <div className="soft-card rounded-[2rem] p-6 sm:p-10">
              <h2 className="text-2xl font-bold text-[#121629]">
                Request a Private AI Demo
              </h2>
              <p className="mt-1.5 text-sm text-[#434960]">
                Share a few details about your call volume and workflow below.
              </p>
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
