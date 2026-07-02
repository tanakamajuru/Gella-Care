import { Link, useParams, Navigate } from "react-router-dom"
import { ArrowRight, Check, Phone } from "lucide-react"
import { SERVICES, SUPPORT_AREAS, CONTACT } from "@/lib/site"
import { PageHero } from "@/components/shared/PageHero"
import { Button } from "@/components/ui/button"
import { ChecklistItem } from "@/components/shared/ChecklistItem"
import { CtaBand } from "@/components/shared/CtaBand"
import { cn } from "@/lib/utils"

const ACCENT = {
  green: { bg: "bg-brand-green", soft: "bg-brand-green-soft", text: "text-brand-green" },
  navy: { bg: "bg-brand-navy", soft: "bg-secondary", text: "text-brand-navy" },
  purple: {
    bg: "bg-brand-purple",
    soft: "bg-brand-purple-soft",
    text: "text-brand-purple",
  },
} as const

export function ServiceDetail() {
  const { slug } = useParams()
  const service = SERVICES.find((s) => s.slug === slug)

  if (!service) return <Navigate to="/services" replace />

  const accent = ACCENT[service.color]
  const others = SERVICES.filter((s) => s.slug !== service.slug)
  const homeCareAreas = SUPPORT_AREAS.filter((a) => a.group === "home-care")

  return (
    <>
      <PageHero
        breadcrumb={service.title}
        title={service.title}
        subtitle={service.short}
      />

      <section className="container-page py-16 sm:py-20">
        <div className="grid items-start gap-12 lg:grid-cols-2">
          <div className="overflow-hidden rounded-3xl shadow-xl">
            <img
              src={service.image}
              alt={service.title}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </div>
          <div>
            <span
              className={cn(
                "inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold",
                accent.soft,
                accent.text,
              )}
            >
              <service.icon className="h-4 w-4" />
              {service.title}
            </span>
            <h2 className="mt-4 text-2xl font-bold sm:text-3xl">
              Support that fits around you
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-brand-ink">
              {service.intro}
            </p>

            <div className="mt-6 rounded-2xl border border-border bg-card p-5 shadow-sm">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-brand-navy">
                Support Includes
              </h3>
              <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                {service.supportIncludes.map((item) => (
                  <ChecklistItem key={item} label={item} tone={service.color} />
                ))}
              </ul>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <Button asChild size="lg" className="h-12 px-5">
                <Link to="/referrals">
                  Make a Referral
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-12 border-brand-navy/20 px-5 text-brand-navy hover:bg-brand-navy hover:text-white"
              >
                <a href={CONTACT.phoneHref}>
                  <Phone className="h-4 w-4" />
                  Speak to Our Team
                </a>
              </Button>
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="mt-16">
          <h2 className="text-center text-2xl font-bold sm:text-3xl">
            What's Included
          </h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {service.features.map((f) => (
              <div
                key={f.title}
                className="flex gap-4 rounded-2xl border border-border bg-card p-6 shadow-sm"
              >
                <span
                  className={cn(
                    "flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-white",
                    accent.bg,
                  )}
                >
                  <Check className="h-5 w-5" strokeWidth={3} />
                </span>
                <div>
                  <h3 className="text-base font-bold">{f.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-brand-ink">
                    {f.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Home Care specialist support areas */}
      {service.slug === "home-care" && (
        <section className="container-page pb-4">
          <h2 className="text-center text-2xl font-bold sm:text-3xl">
            Specialist Support We Provide
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-sm text-brand-ink">
            Alongside everyday home care, we offer specialist, person-centred
            support for a range of needs.
          </p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {homeCareAreas.map((a) => {
              const AIcon = a.icon
              return (
                <Link
                  key={a.slug}
                  to={`/who-we-support/${a.slug}`}
                  className="group flex flex-col rounded-2xl border border-border bg-card p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-green-soft text-brand-green">
                    <AIcon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-4 text-base font-bold">{a.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-brand-ink">
                    {a.summary}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-green">
                    Read more
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              )
            })}
          </div>
        </section>
      )}

      {/* Other services */}
      <section className="bg-brand-cream py-16 sm:py-20">
        <div className="container-page">
          <h2 className="text-center text-2xl font-bold sm:text-3xl">
            Explore Our Other Services
          </h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {others.map((o) => (
              <Link
                key={o.slug}
                to={`/services/${o.slug}`}
                className="group flex items-center gap-4 rounded-2xl border border-border bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
              >
                <span
                  className={cn(
                    "flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-white",
                    ACCENT[o.color].bg,
                  )}
                >
                  <o.icon className="h-6 w-6" />
                </span>
                <div className="flex-1">
                  <h3 className="text-base font-bold">{o.title}</h3>
                  <p className="mt-1 text-sm text-brand-ink">{o.short}</p>
                </div>
                <ArrowRight className="h-5 w-5 text-brand-ink transition-transform group-hover:translate-x-1" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
