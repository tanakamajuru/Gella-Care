import { Link } from "react-router-dom"
import { Phone, Mail, MapPin } from "lucide-react"
import { CONTACT, NAV } from "@/lib/site"
import { Button } from "@/components/ui/button"
import { LogoMark } from "@/components/shared/Logo"

export function Footer() {
  return (
    <footer>
      {/* Contact CTA band */}
      <div className="bg-gradient-to-r from-brand-navy via-brand-navy to-brand-purple text-white">
        <div className="container-page grid gap-8 py-10 md:grid-cols-2 lg:grid-cols-4 lg:items-center">
          <FooterContact
            icon={<Phone className="h-5 w-5" />}
            title="Call Us"
            lines={[CONTACT.phone, CONTACT.hours]}
            href={CONTACT.phoneHref}
          />
          <FooterContact
            icon={<Mail className="h-5 w-5" />}
            title="Email Us"
            lines={[CONTACT.email, "We aim to respond within 24 hours"]}
            href={CONTACT.emailHref}
          />
          <FooterContact
            icon={<MapPin className="h-5 w-5" />}
            title="Our Coverage"
            lines={[CONTACT.coverage, "Supporting our local community"]}
          />
          <div className="flex lg:justify-end">
            <Button asChild size="lg" className="h-12 w-full px-6 lg:w-auto">
              <Link to="/referrals">Make a Referral</Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Main footer links */}
      <div className="bg-brand-navy-deep text-white/80">
        <div className="container-page grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white">
                <LogoMark className="h-8 w-8" />
              </span>
              <div className="leading-tight">
                <p className="font-heading text-lg font-extrabold text-white">
                  GELLA
                </p>
                <p className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-brand-green">
                  Care Services
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-white/70">
              Compassionate, person-centred care helping people with mental
              health needs live safely, independently and well.
            </p>
          </div>

          <FooterLinks
            title="Quick Links"
            links={NAV.map((n) => ({ label: n.label, href: n.href }))}
          />
          <FooterLinks
            title="Our Services"
            links={NAV.find((n) => n.href === "/services")!.children!.map(
              (c) => ({
                label: c.label,
                href: c.href,
              }),
            )}
          />

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wide !text-white">
              Get in Touch
            </h4>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand-green" />
                <span className="flex flex-col">
                  <a href={CONTACT.phoneHref} className="hover:text-white">
                    {CONTACT.phone}
                  </a>
                  <a href={CONTACT.phone2Href} className="hover:text-white">
                    {CONTACT.phone2}
                  </a>
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand-green" />
                <a href={CONTACT.emailHref} className="break-all hover:text-white">
                  {CONTACT.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-green" />
                <span>{CONTACT.coverage}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10">
          <div className="container-page flex flex-col items-center justify-between gap-3 py-5 text-xs text-white/60 sm:flex-row">
            <p>© 2026 Gella Care Services Ltd. All rights reserved.</p>
            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1">
              <Link to="/privacy" className="hover:text-white">
                Privacy Policy
              </Link>
              <Link to="/terms" className="hover:text-white">
                Terms & Conditions
              </Link>
              <span>CQC Registered: {CONTACT.cqcNumber}</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

function FooterContact({
  icon,
  title,
  lines,
  href,
}: {
  icon: React.ReactNode
  title: string
  lines: string[]
  href?: string
}) {
  const body = (
    <div className="flex items-center gap-3">
      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/10 text-white">
        {icon}
      </span>
      <div className="leading-tight">
        <p className="font-semibold text-white">{title}</p>
        <p className="text-sm text-white/85">{lines[0]}</p>
        <p className="text-xs text-white/60">{lines[1]}</p>
      </div>
    </div>
  )
  return href ? (
    <a href={href} className="transition-opacity hover:opacity-90">
      {body}
    </a>
  ) : (
    body
  )
}

function FooterLinks({
  title,
  links,
}: {
  title: string
  links: { label: string; href: string }[]
}) {
  return (
    <div>
      <h4 className="text-sm font-semibold uppercase tracking-wide !text-white">
        {title}
      </h4>
      <ul className="mt-4 space-y-2.5 text-sm">
        {links.map((l) => (
          <li key={l.href}>
            <Link to={l.href} className="transition-colors hover:text-white">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
