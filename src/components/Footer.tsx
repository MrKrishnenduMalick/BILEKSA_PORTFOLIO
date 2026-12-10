import Link from "next/link";
import { ArrowUpRight, Mail, PhoneCall } from "lucide-react";
import { BrandLogo } from "./BrandLogo";

export function Footer() {
  return (
    <footer className="border-t border-amber-300/25 bg-[#090c15]/88 backdrop-blur-xl text-slate-200">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5 space-y-5">
            <BrandLogo size="md" />
            <p className="max-w-md text-sm leading-relaxed text-slate-300">
              BILEKSA is a specialist AI Voice Agent agency building intelligent voice systems that
              answer incoming business calls 24/7, speak naturally with callers, handle enquiries,
              qualify leads, and book appointments.
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-300/30 bg-white/8 px-3.5 py-1.5 text-xs font-medium text-amber-200">
              <PhoneCall className="h-3.5 w-3.5 text-amber-300" />
              <span>Your Business Never Misses a Call</span>
            </div>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-amber-300/90">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/" className="text-slate-300 hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/work" className="text-slate-300 hover:text-white transition-colors">
                  Work
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-slate-300 hover:text-white transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-slate-300 hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-amber-300/90">
              Selected Work
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/work/estara"
                  className="inline-flex items-center gap-1 text-slate-300 hover:text-white transition-colors"
                >
                  <span>ESTARA — Real Estate AI</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
                </Link>
              </li>
              <li>
                <Link
                  href="/work/adamas-ai"
                  className="inline-flex items-center gap-1 text-slate-300 hover:text-white transition-colors"
                >
                  <span>Adamas AI — Education Admissions</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
                </Link>
              </li>
              <li>
                <Link
                  href="/work#solutions"
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  Industry Solution Blueprints
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-amber-300/90">
              Private Demo
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              Request a tailored voice walkthrough for your team.
            </p>
            <a
              href="mailto:bileksa.ai@gmail.com"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-white hover:text-amber-200 transition-colors"
            >
              <Mail className="h-3.5 w-3.5 text-amber-300" />
              <span>bileksa.ai@gmail.com</span>
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-300 hover:text-amber-200 transition-colors"
            >
              <span>Book a Private AI Demo</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-8 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} BILEKSA. Specialist AI Voice Agent Agency.</p>
          <p>
            Project showcases represent engineering systems and capabilities; no unapproved client endorsements are implied.
          </p>
        </div>
      </div>
    </footer>
  );
}
