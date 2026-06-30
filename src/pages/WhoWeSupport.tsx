import {
  Brain,
  Puzzle,
  HeartPulse,
  Activity,
  Users,
  CloudRain,
  Repeat,
  HandHeart,
} from "lucide-react"
import { MENTAL_HEALTH_FEATURES } from "@/lib/site"
import { PageHero } from "@/components/shared/PageHero"
import { SectionHeading } from "@/components/shared/SectionHeading"
import { IconFeatureItem } from "@/components/shared/IconFeatureItem"
import { CtaBand } from "@/components/shared/CtaBand"

const AREAS = [
  {
    id: "mental-health-conditions",
    icon: Brain,
    title: "Mental health conditions",
    text: "Support for people living with a wide range of mental health needs.",
  },
  {
    id: "learning-disabilities",
    icon: Puzzle,
    title: "Learning disabilities",
    text: "Tailored support to build independence and daily living skills.",
  },
  {
    id: "autism",
    icon: HeartPulse,
    title: "Autism",
    text: "Understanding, structured support shaped around each person.",
  },
  {
    id: "dual-diagnosis",
    icon: Activity,
    title: "Dual diagnosis",
    text: "Coordinated support for co-occurring mental health and other needs.",
  },
  {
    id: "complex-behaviours",
    icon: Users,
    title: "Complex behaviours",
    text: "Positive behaviour support delivered safely and with dignity.",
  },
  {
    id: "anxiety-and-depression",
    icon: CloudRain,
    title: "Anxiety & depression",
    text: "Compassionate help to manage anxiety, low mood and build resilience.",
  },
  {
    id: "social-isolation",
    icon: Repeat,
    title: "Social isolation",
    text: "Reconnecting people with their community and reducing loneliness.",
  },
  {
    id: "and-more",
    icon: HandHeart,
    title: "And more",
    text: "People leaving hospital, complex emotional needs and more — talk to us.",
  },
]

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
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {AREAS.map(({ id, icon: Icon, title, text }) => (
            <div
              key={title}
              id={id}
              className="scroll-mt-28 rounded-2xl border border-border bg-card p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-green-soft text-brand-green">
                <Icon className="h-6 w-6" />
              </span>
              <h3 className="mt-4 text-base font-bold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-brand-ink">
                {text}
              </p>
            </div>
          ))}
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
              src="https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?auto=format&fit=crop&w=900&q=80"
              alt="A calm, supportive conversation"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
