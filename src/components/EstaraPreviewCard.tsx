import { CheckCircle2, Home, MapPin, PhoneCall, ShieldCheck } from "lucide-react";

export function EstaraPreviewCard() {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-900/10 bg-white shadow-sm">
      {/* Mini browser header */}
      <div className="flex items-center justify-between border-b border-slate-900/8 bg-[#F5F9FF] px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
          <span className="ml-2 text-xs font-semibold text-[#121629]">
            ESTARA · Talk to Priya (Demo Console)
          </span>
        </div>
        <span className="rounded-full bg-blue-100/80 px-2.5 py-0.5 text-[10px] font-semibold text-blue-800">
          EN / HI / BN
        </span>
      </div>

      {/* Simulated ESTARA split view matching actual ESTARA app */}
      <div className="grid gap-4 p-4 sm:grid-cols-12">
        <div className="space-y-3 sm:col-span-7">
          <div className="rounded-xl bg-[#F8F7FC] p-3 text-xs text-[#434960]">
            <div className="flex items-center gap-1.5 font-semibold text-[#121629]">
              <PhoneCall className="h-3.5 w-3.5 text-blue-600" />
              <span>Priya (ESTARA AI Sales Consultant)</span>
            </div>
            <p className="mt-1.5 leading-relaxed">
              &ldquo;Hello! Tell me the city, property type, and budget you have in mind, and
              I&apos;ll share matching homes from verified listings.&rdquo;
            </p>
          </div>
          <div className="ml-6 rounded-xl bg-blue-600 p-3 text-xs text-white">
            &ldquo;Looking for a 3 BHK in Kolkata under 1.2 crore, ready to move.&rdquo;
          </div>
          <div className="rounded-xl border border-emerald-200/80 bg-emerald-50/50 p-3 text-xs text-[#121629]">
            <div className="flex items-center gap-1.5 font-semibold text-emerald-800">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>Verified Database Match · Site Visit Available</span>
            </div>
            <p className="mt-1 text-[#434960]">
              Matching options presented strictly within 1.2 Cr maximum budget, ready-to-move
              filter enforced, with Saturday visit slot ready to request.
            </p>
          </div>
        </div>

        <div className="rounded-xl border border-slate-900/8 bg-[#FFFAF5]/70 p-3.5 sm:col-span-5">
          <div className="text-[11px] font-bold uppercase tracking-wider text-[#6c738d]">
            Captured Buyer Profile
          </div>
          <dl className="mt-2.5 space-y-2 text-xs">
            <div className="flex items-center justify-between">
              <dt className="flex items-center gap-1 text-[#6c738d]">
                <MapPin className="h-3 w-3" /> Where
              </dt>
              <dd className="font-semibold text-[#121629]">Kolkata</dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="flex items-center gap-1 text-[#6c738d]">
                <Home className="h-3 w-3" /> Type
              </dt>
              <dd className="font-semibold text-[#121629]">3 BHK · Ready</dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-[#6c738d]">Budget Rule</dt>
              <dd className="font-semibold text-[#121629]">Strict ≤ ₹1.2 Cr</dd>
            </div>
            <div className="flex items-center justify-between border-t border-slate-900/8 pt-2">
              <dt className="text-[#6c738d]">Next Step</dt>
              <dd className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                <CheckCircle2 className="h-3.5 w-3.5" /> Visit Requested
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}
