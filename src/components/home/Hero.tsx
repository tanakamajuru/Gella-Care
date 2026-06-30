import { Link } from "react-router-dom"
import { Phone, Mail, UserPlus, Star, ShieldCheck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { TRUST_BADGES, HERO_IMAGE, CONTACT } from "@/lib/site"

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-brand-green-soft/60 to-white">
      <div className="container-page grid items-center gap-10 py-12 lg:grid-cols-2 lg:py-16">
        {/* Copy */}
        <div>
          <h1 className="text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl">
            Compassionate Care.
            <br />
            <span className="text-brand-green">Stronger Together.</span>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-brand-ink">
            Gella Care Services provides supported living, home care and
            community support to help people with mental health needs live
            safely, independently and well.
          </p>

          <ul className="mt-7 grid gap-4 sm:grid-cols-3">
            {TRUST_BADGES.map(({ label, icon: Icon }) => (
              <li key={label} className="flex items-start gap-2.5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-green/10 text-brand-green">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="text-sm font-medium leading-snug text-brand-navy">
                  {label}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg" className="h-12 px-5">
              <Link to="/referrals">
                <UserPlus className="h-4 w-4" />
                Make a Referral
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
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-12 border-brand-navy/20 px-5 text-brand-navy hover:bg-brand-navy hover:text-white"
            >
              <a href={CONTACT.emailHref}>
                <Mail className="h-4 w-4" />
                Email Us
              </a>
            </Button>
          </div>
        </div>

        {/* Image + CQC badge */}
        <div className="relative">
          <div className="overflow-hidden rounded-3xl shadow-2xl">
            <img
              src={HERO_IMAGE}
              alt="A Gella Care support worker smiling with a person they support"
              className="h-[360px] w-full object-cover sm:h-[440px]"
            />
          </div>

          <div className="absolute -bottom-5 right-4 w-52 rounded-2xl bg-brand-navy p-4 text-white shadow-xl sm:right-6">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-brand-green" />
              <div className="leading-tight">
                <p className="text-sm font-semibold">CQC Registered</p>
                <p className="text-[0.7rem] text-white/70">
                  {CONTACT.cqcNumber}
                </p>
              </div>
            </div>
            <div className="mt-2 flex gap-0.5 text-yellow-400">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-current" />
              ))}
            </div>
            <p className="mt-1.5 text-sm font-semibold leading-snug">
              Quality care you can trust.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
