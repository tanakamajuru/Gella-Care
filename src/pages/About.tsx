import { Heart, Target, Eye, ShieldCheck, Users, Sparkles } from "lucide-react"
import aboutImg from "@/assets/who we help.jpg"
import { PageHero } from "@/components/shared/PageHero"
import { SectionHeading } from "@/components/shared/SectionHeading"
import { ChecklistItem } from "@/components/shared/ChecklistItem"
import { CtaBand } from "@/components/shared/CtaBand"

const VALUES = [
  {
    icon: Heart,
    title: "Compassion",
    text: "We lead with kindness, dignity and respect in every interaction.",
  },
  {
    icon: Users,
    title: "Person-Centred",
    text: "Support is shaped around each individual's goals, strengths and choices.",
  },
  {
    icon: ShieldCheck,
    title: "Safe & Trusted",
    text: "Reliable, well-managed care that families and professionals can depend on.",
  },
  {
    icon: Sparkles,
    title: "Empowering",
    text: "We help people build independence, confidence and resilience.",
  },
]

const STATS = [
  { value: "100%", label: "Person-centred care" },
  { value: "24/7", label: "Support available" },
  { value: "5★", label: "Quality you can trust" },
  { value: "CQC", label: "Registered provider" },
]

export function About() {
  return (
    <>
      <PageHero
        breadcrumb="About Us"
        title="About Gella Care Services"
        subtitle="People at the heart of everything we do — compassionate care that helps people live safely, independently and well."
      />

      {/* Intro */}
      <section className="container-page py-16 sm:py-20">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="overflow-hidden rounded-3xl shadow-xl">
            <img
              src={aboutImg}
              alt="A Gella Care team member supporting a client"
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </div>
          <div>
            <SectionHeading
              align="left"
              eyebrow="Who We Are"
              title="Care built on trust and compassion"
              subtitle="Gella Care Services is a person-centred care provider supporting people with mental health needs, learning disabilities and complex needs across Bedford and the surrounding areas."
            />
            <p className="mt-4 text-sm leading-relaxed text-brand-ink">
              We believe everyone deserves to live safely, independently and with
              dignity. Our experienced and caring team works closely with
              individuals, families and professionals to deliver flexible support
              that genuinely makes a difference.
            </p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              <ChecklistItem label="Experienced & caring team" />
              <ChecklistItem label="Recovery-focused support" />
              <ChecklistItem label="Strong community connections" />
              <ChecklistItem label="Safe & well managed" />
            </ul>
          </div>
        </div>
      </section>

      {/* Mission / Vision */}
      <section className="bg-brand-cream py-16 sm:py-20">
        <div className="container-page grid gap-8 md:grid-cols-2">
          <div className="rounded-3xl border border-border bg-white p-8 shadow-sm">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-green-soft text-brand-green">
              <Target className="h-7 w-7" />
            </span>
            <h3 className="mt-5 text-xl font-bold">Our Mission</h3>
            <p className="mt-3 text-sm leading-relaxed text-brand-ink">
              To provide compassionate, high-quality and person-centred support
              that empowers people to live the life they choose — safely,
              independently and well.
            </p>
          </div>
          <div className="rounded-3xl border border-border bg-white p-8 shadow-sm">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-purple-soft text-brand-purple">
              <Eye className="h-7 w-7" />
            </span>
            <h3 className="mt-5 text-xl font-bold">Our Vision</h3>
            <p className="mt-3 text-sm leading-relaxed text-brand-ink">
              A community where everyone — regardless of their needs — is
              supported to thrive, feel valued and reach their full potential.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="container-page py-16 sm:py-20">
        <SectionHeading
          title="Our Values"
          subtitle="The principles that guide every decision we make and every person we support."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="rounded-2xl border border-border bg-card p-6 text-center shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
            >
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand-green-soft text-brand-green">
                <Icon className="h-7 w-7" />
              </span>
              <h3 className="mt-4 text-base font-bold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-brand-ink">
                {text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="bg-brand-navy">
        <div className="container-page grid grid-cols-2 gap-8 py-12 lg:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label} className="text-center">
              <p className="font-heading text-4xl font-extrabold text-brand-green">
                {s.value}
              </p>
              <p className="mt-1 text-sm text-white/80">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  )
}
