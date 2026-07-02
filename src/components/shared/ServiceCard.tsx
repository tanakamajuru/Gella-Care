import { Link } from "react-router-dom"
import { ArrowRight } from "lucide-react"
import type { Service } from "@/lib/site"
import { ChecklistItem } from "@/components/shared/ChecklistItem"
import { cn } from "@/lib/utils"

const COLOR = {
  green: {
    badge: "bg-brand-green text-white",
    link: "text-brand-green hover:text-brand-green-dark",
    ring: "group-hover:border-brand-green/40",
  },
  navy: {
    badge: "bg-brand-navy text-white",
    link: "text-brand-navy hover:text-brand-navy-deep",
    ring: "group-hover:border-brand-navy/30",
  },
  purple: {
    badge: "bg-brand-purple text-white",
    link: "text-brand-purple hover:text-brand-purple/80",
    ring: "group-hover:border-brand-purple/40",
  },
} as const

export function ServiceCard({ service }: { service: Service }) {
  const c = COLOR[service.color]
  const Icon = service.icon

  return (
    <article
      className={cn(
        "group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl",
        c.ring,
      )}
    >
      <div className="relative h-44">
        <div className="h-full overflow-hidden">
          <img
            src={service.image}
            alt={service.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
        <span
          className={cn(
            "absolute -bottom-6 left-6 z-10 flex h-14 w-14 items-center justify-center rounded-full shadow-lg ring-4 ring-card",
            c.badge,
          )}
        >
          <Icon className="h-6 w-6" />
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6 pt-9">
        <h3 className="text-xl font-bold">{service.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-brand-ink">
          {service.short}
        </p>

        <ul className="mt-5 space-y-2.5">
          {service.bullets.map((b) => (
            <ChecklistItem key={b} label={b} tone={service.color} />
          ))}
        </ul>

        <Link
          to={`/services/${service.slug}`}
          className={cn(
            "mt-6 inline-flex items-center gap-1.5 text-sm font-semibold transition-colors",
            c.link,
          )}
        >
          Learn more
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </article>
  )
}
