import { cn } from "@/lib/utils"

export function SectionHeading({
  title,
  subtitle,
  align = "center",
  className,
  eyebrow,
}: {
  title: string
  subtitle?: string
  align?: "center" | "left"
  className?: string
  eyebrow?: string
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-3",
        align === "center" ? "items-center text-center" : "items-start text-left",
        className,
      )}
    >
      {eyebrow && (
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-green">
          {eyebrow}
        </span>
      )}
      <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
      <HeartDivider className={align === "center" ? "" : "ml-0"} />
      {subtitle && (
        <p
          className={cn(
            "max-w-2xl text-base leading-relaxed text-brand-ink",
            align === "center" ? "mx-auto" : "",
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  )
}

export function HeartDivider({ className }: { className?: string }) {
  return (
    <svg
      width="68"
      height="14"
      viewBox="0 0 68 14"
      fill="none"
      className={cn("text-brand-green", className)}
      aria-hidden="true"
    >
      <path
        d="M2 9C12 9 18 5 22 5s5 4 9 4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.5"
      />
      <path
        d="M34 11c-.5 0-3.4-2.2-4.4-3.4A2.7 2.7 0 0 1 34 4.2a2.7 2.7 0 0 1 4.4 3.4C37.4 8.8 34.5 11 34 11Z"
        fill="currentColor"
      />
      <path
        d="M66 9C56 9 50 5 46 5s-5 4-9 4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.5"
      />
    </svg>
  )
}
