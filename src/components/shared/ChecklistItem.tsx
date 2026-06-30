import { Check } from "lucide-react"
import { cn } from "@/lib/utils"

export function ChecklistItem({
  label,
  className,
  tone = "green",
}: {
  label: string
  className?: string
  tone?: "green" | "navy" | "purple"
}) {
  const toneClass =
    tone === "navy"
      ? "bg-brand-navy"
      : tone === "purple"
        ? "bg-brand-purple"
        : "bg-brand-green"

  return (
    <li className={cn("flex items-start gap-2.5 text-sm text-brand-ink", className)}>
      <span
        className={cn(
          "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-white",
          toneClass,
        )}
        aria-hidden="true"
      >
        <Check className="h-3 w-3" strokeWidth={3} />
      </span>
      <span>{label}</span>
    </li>
  )
}
