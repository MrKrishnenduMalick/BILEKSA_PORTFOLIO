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
    <div className="gold-glass-backdrop py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <span className="premium-glass-card inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-amber-200">
                <PhoneCall className="h-3.5 w-3.5 text-sky-300" />
                <span>Get in Touch</span>
              </span>
              <h1 className="text-4xl font-extrabold tracking-tight text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.85)] sm:text-5xl">
                LET&apos;S TALK ABOUT YOUR BUSINESS.
              </h1>
              <p className="text-base text-slate-200 drop-shadow-[0_1px_8px_rgba(0,0,0,0.85)]">
                Tell us how your business handles incoming calls today and see a private voice
                agent demo.
              </p>
            </div>

            <div className="premium-glass-card overflow-hidden rounded-[2rem] p-2">
              <Image
                src="/images/hero-frame-3.jpg"
                alt="Executive speaking smoothly during a BILEKSA AI Voice Agent call"
                width={1408}
                height={768}
                priority
                className="aspect-[16/10] w-full rounded-[1.5rem] object-cover object-left"
              />
            </div>

            <div className="premium-glass-card rounded-2xl p-5 space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-200">
                <CalendarClock className="h-4 w-4 text-violet-300" />
                <span>Private Demo Scope</span>
              </div>
              <ul className="space-y-1 text-sm text-slate-200">
                <li>• Missed-call &amp; enquiry mapping</li>
                <li>• ESTARA &amp; Adamas AI architecture walkthrough</li>
                <li>• Booking &amp; human handoff planning</li>
              </ul>
              <div className="border-t border-white/10 pt-3 mt-3 flex items-center justify-between text-sm">
                <span className="text-slate-300">Direct email</span>
                <a
                  href="mailto:bileksa.ai@gmail.com"
                  className="inline-flex items-center gap-1.5 font-semibold text-amber-200 hover:text-white transition-colors"
                >
                  <Mail className="h-4 w-4" />
                  <span>bileksa.ai@gmail.com</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-7">
            <div className="premium-glass-card rounded-[2rem] p-6 sm:p-10">
              <h2 className="text-2xl font-bold text-white">
                Request a Private AI Demo
              </h2>
              <p className="mt-1 text-sm text-slate-300">
                Share your call workflow details below.
              </p>
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
