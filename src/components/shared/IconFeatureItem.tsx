import type { LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"

export function IconFeatureItem({
  label,
  icon: Icon,
  className,
  iconClassName,
}: {
  label: string
  icon: LucideIcon
  className?: string
  iconClassName?: string
}) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <span
        className={cn(
          "flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-purple-soft text-brand-purple",
          iconClassName,
        )}
      >
        <Icon className="h-4 w-4" />
      </span>
      <span className="text-sm font-medium text-brand-ink">{label}</span>
    </div>
  )
}
