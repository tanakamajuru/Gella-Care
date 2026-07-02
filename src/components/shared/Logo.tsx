import { Link } from "react-router-dom"
import { cn } from "@/lib/utils"
import logoUrl from "@/assets/gella martin hd - Copy.jpg.jpeg"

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
      className={cn("flex items-center group", className)}
      aria-label="Gella Care Supported Living Services — home"
    >
      <img
        src={logoUrl}
        alt="Gella Care Supported Living Services"
        className={cn(
          "w-auto object-contain",
          showTagline ? "h-12 sm:h-14" : "h-11",
        )}
      />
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
