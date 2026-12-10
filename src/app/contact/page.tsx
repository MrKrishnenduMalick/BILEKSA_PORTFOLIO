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
              <span className="premium-glass-card inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-blue-700">
                <PhoneCall className="h-3.5 w-3.5" />
                <span>Get in Touch</span>
              </span>
              <h1 className="text-4xl font-extrabold tracking-tight text-[#121629] sm:text-5xl">
                LET&apos;S TALK ABOUT YOUR BUSINESS.
              </h1>
              <p className="text-base text-[#434960]">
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
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#6c738d]">
                <CalendarClock className="h-4 w-4 text-violet-600" />
                <span>Private Demo Scope</span>
              </div>
              <ul className="space-y-1 text-sm text-[#434960]">
                <li>• Missed-call &amp; enquiry mapping</li>
                <li>• ESTARA &amp; Adamas AI architecture walkthrough</li>
                <li>• Booking &amp; human handoff planning</li>
              </ul>
              <div className="border-t border-amber-900/10 pt-3 mt-3 flex items-center justify-between text-sm">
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

          {/* Right Column */}
          <div className="lg:col-span-7">
            <div className="premium-glass-card rounded-[2rem] p-6 sm:p-10">
              <h2 className="text-2xl font-bold text-[#121629]">
                Request a Private AI Demo
              </h2>
              <p className="mt-1 text-sm text-[#434960]">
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
