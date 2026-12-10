import Image from "next/image";
import Link from "next/link";

interface BrandLogoProps {
  size?: "sm" | "md" | "lg";
  href?: string;
}

export function BrandLogo({ size = "md", href = "/" }: BrandLogoProps) {
  const iconSizes = {
    sm: 30,
    md: 38,
    lg: 46,
  };

  const textSizes = {
    sm: "text-base tracking-[0.2em]",
    md: "text-lg tracking-[0.22em]",
    lg: "text-xl tracking-[0.24em]",
  };

  const content = (
    <span className="inline-flex items-center gap-2.5 select-none">
      <span className="relative flex items-center justify-center rounded-xl bg-white p-0.5 shadow-sm ring-1 ring-slate-900/5">
        <Image
          src="/images/bileksa-logo.png"
          alt="BILEKSA official logo"
          width={iconSizes[size]}
          height={iconSizes[size]}
          className="object-contain"
          priority
        />
      </span>
      <span className={`font-semibold text-[#121629] ${textSizes[size]}`}>
        BILEKSA
      </span>
    </span>
  );

  if (!href) return content;

  return (
    <Link
      href={href}
      aria-label="BILEKSA Home"
      className="inline-flex items-center transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 rounded-lg"
    >
      {content}
    </Link>
  );
}
