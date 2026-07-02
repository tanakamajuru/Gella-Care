import { Link, useParams, Navigate } from "react-router-dom"
import { ArrowRight, Phone } from "lucide-react"
import { SUPPORT_AREAS, CONTACT } from "@/lib/site"
import { PageHero } from "@/components/shared/PageHero"
import { Button } from "@/components/ui/button"
import { CtaBand } from "@/components/shared/CtaBand"

export function SupportAreaDetail() {
  const { slug } = useParams()
  const area = SUPPORT_AREAS.find((a) => a.slug === slug)

  if (!area) return <Navigate to="/who-we-support" replace />

  const Icon = area.icon
  const siblings = SUPPORT_AREAS.filter(
    (a) => a.group === area.group && a.slug !== area.slug,
  )
  const backLink =
    area.group === "home-care" ? "/services/home-care" : "/who-we-support"
  const backLabel = area.group === "home-care" ? "Home Care" : "Who We Support"

  return (
    <>
      <PageHero
        breadcrumb={area.title}
        title={area.title}
        subtitle={area.summary}
      />

      <section className="container-page py-16 sm:py-20">
        <div className="mx-auto max-w-3xl">
          <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-green-soft text-brand-green">
            <Icon className="h-8 w-8" />
          </span>
          <p className="mt-6 text-lg leading-relaxed text-brand-ink">
            {area.description}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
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

        {siblings.length > 0 && (
          <div className="mt-16">
            <h2 className="text-center text-2xl font-bold sm:text-3xl">
              {area.group === "home-care"
                ? "Explore Our Other Services"
                : "Other Areas We Support"}
            </h2>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {siblings.map((s) => {
                const SIcon = s.icon
                return (
                  <Link
                    key={s.slug}
                    to={`/who-we-support/${s.slug}`}
                    className="group flex flex-col rounded-2xl border border-border bg-card p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
                  >
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-green-soft text-brand-green">
                      <SIcon className="h-6 w-6" />
                    </span>
                    <h3 className="mt-4 text-base font-bold">{s.title}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-brand-ink">
                      {s.summary}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-green">
                      Read more
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </Link>
                )
              })}
            </div>
            <div className="mt-8 text-center">
              <Button asChild variant="outline" size="lg" className="h-11 px-5">
                <Link to={backLink}>Back to {backLabel}</Link>
              </Button>
            </div>
          </div>
        )}
      </section>

      <CtaBand />
    </>
  )
}
