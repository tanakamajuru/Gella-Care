import { Link } from "react-router-dom"
import { Phone, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { CONTACT } from "@/lib/site"

export function CtaBand({
  title = "Ready to talk about support?",
  subtitle = "Whether you're a family member, professional or looking for support yourself, our friendly team is here to help.",
}: {
  title?: string
  subtitle?: string
}) {
  return (
    <section className="container-page py-16">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-navy to-brand-purple px-6 py-12 text-center sm:px-12">
        <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-brand-green/20 blur-3xl" />
        <div className="relative mx-auto max-w-2xl">
          <h2 className="text-2xl font-bold !text-white sm:text-3xl">{title}</h2>
          <p className="mt-3 text-white/80">{subtitle}</p>
          <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button asChild size="lg" className="w-full sm:w-auto">
              <Link to="/referrals">
                Make a Referral
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="w-full border-white/30 bg-white/10 text-white hover:bg-white hover:text-brand-navy sm:w-auto"
            >
              <a href={CONTACT.phoneHref}>
                <Phone className="h-4 w-4" />
                {CONTACT.phonesDisplay}
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
