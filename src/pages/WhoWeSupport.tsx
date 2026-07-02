import { Link } from "react-router-dom"
import { ArrowRight } from "lucide-react"
import { SUPPORT_AREAS, MENTAL_HEALTH_FEATURES } from "@/lib/site"
import mentalHealthImg from "@/assets/complex mental health.jpg"
import { PageHero } from "@/components/shared/PageHero"
import { SectionHeading } from "@/components/shared/SectionHeading"
import { IconFeatureItem } from "@/components/shared/IconFeatureItem"
import { CtaBand } from "@/components/shared/CtaBand"

const AREAS = SUPPORT_AREAS.filter((a) => a.group === "who-we-support")

export function WhoWeSupport() {
  return (
    <>
      <PageHero
        breadcrumb="Who We Support"
        title="Who We Support"
        subtitle="We support individuals with a wide range of needs — always with a recovery-focused, person-centred approach."
      />

      <section className="container-page py-16 sm:py-20">
        <SectionHeading
          title="The People We Support"
          subtitle="Everyone is different. We take the time to understand each person and shape support around their strengths, goals and needs."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {AREAS.map((area) => {
            const Icon = area.icon
            return (
              <Link
                key={area.slug}
                to={`/who-we-support/${area.slug}`}
                className="group flex flex-col rounded-2xl border border-border bg-card p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-green-soft text-brand-green">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-4 text-base font-bold">{area.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-brand-ink">
                  {area.summary}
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

      {/* Mental health support */}
      <section className="bg-brand-cream py-16 sm:py-20">
        <div className="container-page grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading
              align="left"
              eyebrow="Recovery-Focused"
              title="Mental Health Support"
              subtitle="Our support helps people build confidence, stability and independence — at their own pace."
            />
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {MENTAL_HEALTH_FEATURES.map((f) => (
                <IconFeatureItem key={f.label} label={f.label} icon={f.icon} />
              ))}
            </div>
          </div>
          <div className="overflow-hidden rounded-3xl shadow-xl">
            <img
              src={mentalHealthImg}
              alt="A calm, supportive conversation"
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
