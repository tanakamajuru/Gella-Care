import { Link } from "react-router-dom"
import { cn } from "@/lib/utils"

export function Logo({
  className,
  showTagline = true,
}: {
  className?: string
  showTagline?: boolean
}) {
  return (
    <Link
      to="/"
      className={cn("flex items-center gap-3 group", className)}
      aria-label="Gella Care Services — home"
    >
      <LogoMark className="h-11 w-11 shrink-0" />
      <span className="flex flex-col leading-none">
        <span className="flex items-baseline gap-1.5">
          <span className="font-heading text-2xl font-extrabold tracking-tight text-brand-navy">
            GELLA
          </span>
        </span>
        <span className="font-heading text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-brand-green">
          Care Services
        </span>
        {showTagline && (
          <span className="mt-0.5 hidden text-[0.62rem] italic text-brand-ink/70 sm:block">
            People at the heart of everything we do
          </span>
        )}
      </span>
    </Link>
  )
}

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      role="img"
      aria-label="Gella Care logo"
    >
      <path
        d="M24 43c-1 0-2-.4-2.7-1.1L7.6 28.2C3.4 24 3.4 17.2 7.6 13a10.4 10.4 0 0 1 14.7 0l1.7 1.7 1.7-1.7A10.4 10.4 0 0 1 40.4 13c4.2 4.2 4.2 11 0 15.2L26.7 41.9A3.8 3.8 0 0 1 24 43Z"
        fill="#5aa83b"
      />
      <circle cx="18" cy="20" r="3.4" fill="#20294f" />
      <circle cx="30" cy="20" r="3.4" fill="#20294f" />
      <path
        d="M13 31c0-3.3 2.6-5.6 5.5-5.6S24 27.7 24 31v1.5h-11Z"
        fill="#20294f"
      />
      <path
        d="M24 31c0-3.3 2.6-5.6 5.5-5.6S35 27.7 35 31v1.5H24Z"
        fill="#20294f"
      />
    </svg>
  )
}
