import Link from "next/link";
import { ArrowUpRight, Mail, PhoneCall } from "lucide-react";
import { BrandLogo } from "./BrandLogo";

export function Footer() {
  return (
    <footer className="border-t border-slate-900/8 bg-white/75 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5 space-y-5">
            <BrandLogo size="md" />
            <p className="max-w-md text-sm leading-relaxed text-[#434960]">
              BILEKSA is a specialist AI Voice Agent agency building intelligent voice systems that
              answer incoming business calls 24/7, speak naturally with callers, handle enquiries,
              qualify leads, and book appointments.
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-900/10 bg-white px-3.5 py-1.5 text-xs font-medium text-[#121629]">
              <PhoneCall className="h-3.5 w-3.5 text-blue-600" />
              <span>Your Business Never Misses a Call</span>
            </div>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#6c738d]">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/" className="text-[#434960] hover:text-[#121629] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/work" className="text-[#434960] hover:text-[#121629] transition-colors">
                  Work
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-[#434960] hover:text-[#121629] transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-[#434960] hover:text-[#121629] transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#6c738d]">
              Selected Work
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/work/estara"
                  className="inline-flex items-center gap-1 text-[#434960] hover:text-[#121629] transition-colors"
                >
                  <span>ESTARA — Real Estate AI</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                </Link>
              </li>
              <li>
                <Link
                  href="/work/adamas-ai"
                  className="inline-flex items-center gap-1 text-[#434960] hover:text-[#121629] transition-colors"
                >
                  <span>Adamas AI — Education Admissions</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                </Link>
              </li>
              <li>
                <Link
                  href="/work#solutions"
                  className="text-[#434960] hover:text-[#121629] transition-colors"
                >
                  Industry Solution Blueprints
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#6c738d]">
              Private Demo
            </h3>
            <p className="text-sm text-[#434960] leading-relaxed">
              Request a tailored voice walkthrough for your team.
            </p>
            <a
              href="mailto:bileksa.ai@gmail.com"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#121629] hover:text-blue-600 transition-colors"
            >
              <Mail className="h-3.5 w-3.5 text-blue-600" />
              <span>bileksa.ai@gmail.com</span>
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-violet-700 transition-colors"
            >
              <span>Book a Private AI Demo</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-slate-900/8 pt-8 text-xs text-[#6c738d] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} BILEKSA. Specialist AI Voice Agent Agency.</p>
          <p>
            Project showcases represent engineering systems and prototypes; no unapproved client endorsements are implied.
          </p>
        </div>
      </div>
    </footer>
  );
}
