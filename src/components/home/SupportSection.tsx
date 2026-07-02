import { Link } from "react-router-dom"
import { Users } from "lucide-react"
import {
  SUPPORT_AREAS_LEFT,
  SUPPORT_AREAS_RIGHT,
  MENTAL_HEALTH_FEATURES,
} from "@/lib/site"
import { Button } from "@/components/ui/button"
import { ChecklistItem } from "@/components/shared/ChecklistItem"
import { IconFeatureItem } from "@/components/shared/IconFeatureItem"

export function SupportSection() {
  return (
    <section className="bg-brand-cream py-16 sm:py-20">
      <div className="container-page">
        <div className="grid gap-10 rounded-3xl border border-border bg-white p-8 shadow-sm md:grid-cols-[1fr_1px_1fr] md:gap-0 md:p-0">
          {/* Who We Support */}
          <div className="md:p-10">
            <div className="flex items-start gap-4">
              <span className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-brand-green-soft text-brand-green sm:flex">
                <Users className="h-7 w-7" />
              </span>
              <div>
                <h2 className="text-2xl font-bold">Who We Support</h2>
                <p className="mt-2 text-sm text-brand-ink">
                  We support individuals with a range of needs, including:
                </p>
              </div>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
              <ul className="space-y-3">
                {SUPPORT_AREAS_LEFT.map((a) => (
                  <ChecklistItem key={a} label={a} />
                ))}
              </ul>
              <ul className="space-y-3">
                {SUPPORT_AREAS_RIGHT.map((a) => (
                  <ChecklistItem key={a} label={a} />
                ))}
              </ul>
            </div>

            <Button
              asChild
              variant="outline"
              size="lg"
              className="mt-7 h-11 border-brand-navy/20 px-5 text-brand-navy hover:bg-brand-navy hover:text-white"
            >
              <Link to="/who-we-support">View All Support Areas</Link>
            </Button>
          </div>

          {/* Divider */}
          <div className="hidden w-px bg-border md:block" />

          {/* Mental Health */}
          <div className="md:p-10">
            <h2 className="text-2xl font-bold">Mental Health Support</h2>
            <p className="mt-2 text-sm leading-relaxed text-brand-ink">
              Our support is recovery-focused, helping people to build
              confidence, stability and independence.
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
              {MENTAL_HEALTH_FEATURES.map((f) => (
                <IconFeatureItem key={f.label} label={f.label} icon={f.icon} />
              ))}
            </div>

            <Button
              asChild
              variant="outline"
              size="lg"
              className="mt-7 h-11 border-brand-purple/30 px-5 text-brand-purple hover:bg-brand-purple hover:text-white"
            >
              <Link to="/who-we-support">Find Out More</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
