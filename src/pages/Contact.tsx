import { useState } from "react"
import { Phone, Mail, MapPin, Clock, CheckCircle2 } from "lucide-react"
import { CONTACT } from "@/lib/site"
import { PageHero } from "@/components/shared/PageHero"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

const DETAILS = [
  {
    icon: Phone,
    title: "Call Us",
    value: CONTACT.phonesDisplay,
    href: CONTACT.phoneHref,
  },
  { icon: Mail, title: "Email Us", value: CONTACT.email, href: CONTACT.emailHref },
  { icon: MapPin, title: "Coverage", value: CONTACT.coverage },
  { icon: Clock, title: "Opening Hours", value: CONTACT.hours },
]

export function Contact() {
  const [submitted, setSubmitted] = useState(false)
  const [sending, setSending] = useState(false)
  const [error, setError] = useState<string | null>(null)

  return (
    <>
      <PageHero
        breadcrumb="Contact Us"
        title="Contact Us"
        subtitle="We'd love to hear from you. Reach out and our friendly team will respond within 24 hours."
      />

      <section className="container-page py-16 sm:py-20">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {DETAILS.map(({ icon: Icon, title, value, href }) => {
            const inner = (
              <>
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-green-soft text-brand-green">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-4 text-sm font-semibold uppercase tracking-wide text-brand-ink">
                  {title}
                </h3>
                <p className="mt-1 font-semibold text-brand-navy">{value}</p>
              </>
            )
            return href ? (
              <a
                key={title}
                href={href}
                className="rounded-2xl border border-border bg-card p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
              >
                {inner}
              </a>
            ) : (
              <div
                key={title}
                className="rounded-2xl border border-border bg-card p-6 shadow-sm"
              >
                {inner}
              </div>
            )
          })}
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-2">
          {/* Form */}
          <div className="rounded-3xl border border-border bg-card p-8 shadow-sm">
            {submitted ? (
              <div className="flex h-full flex-col items-center justify-center py-10 text-center">
                <CheckCircle2 className="h-16 w-16 text-brand-green" />
                <h2 className="mt-4 text-2xl font-bold">Message sent</h2>
                <p className="mt-2 max-w-sm text-sm text-brand-ink">
                  Thank you for getting in touch. We'll reply within 24 hours.
                </p>
                <Button
                  className="mt-6 h-11 px-5"
                  onClick={() => setSubmitted(false)}
                >
                  Send another message
                </Button>
              </div>
            ) : (
              <form
                className="space-y-5"
                onSubmit={async (e) => {
                  e.preventDefault()
                  const form = e.currentTarget
                  setError(null)
                  setSending(true)
                  try {
                    const data = new FormData(form)
                    data.append("formType", "contact")
                    const res = await fetch("/send.php", {
                      method: "POST",
                      body: data,
                    })
                    const json = await res.json()
                    if (!res.ok || !json.ok) {
                      throw new Error(json.error || "Failed to send")
                    }
                    setSubmitted(true)
                    form.reset()
                  } catch {
                    setError(
                      "Sorry, your message couldn't be sent. Please try again, or email us directly at admin@gellacareservices.net.",
                    )
                  } finally {
                    setSending(false)
                  }
                }}
              >
                <h2 className="text-xl font-bold">Send Us a Message</h2>

                {/* Honeypot — hidden from people, catches bots */}
                <input
                  type="text"
                  name="_gotcha"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="hidden"
                />

                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="name">Name *</Label>
                    <Input id="name" name="name" required placeholder="Jane Doe" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="cemail">Email *</Label>
                    <Input
                      id="cemail"
                      name="email"
                      type="email"
                      required
                      placeholder="you@example.com"
                    />
                  </div>
                  <div className="space-y-2 sm:col-span-2">
                    <Label htmlFor="subject">Subject</Label>
                    <Input
                      id="subject"
                      name="subject"
                      placeholder="How can we help?"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Message *</Label>
                  <Textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    placeholder="Write your message here…"
                  />
                </div>

                {error && (
                  <p className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
                    {error}
                  </p>
                )}

                <Button
                  type="submit"
                  size="lg"
                  className="h-12 w-full"
                  disabled={sending}
                >
                  {sending ? "Sending…" : "Send Message"}
                </Button>
              </form>
            )}
          </div>

          {/* Map / coverage */}
          <div className="overflow-hidden rounded-3xl border border-border shadow-sm">
            <iframe
              title="Gella Care Services coverage area"
              src="https://www.openstreetmap.org/export/embed.html?bbox=-0.55%2C52.10%2C-0.40%2C52.16&layer=mapnik&marker=52.135%2C-0.466"
              className="h-full min-h-[420px] w-full border-0"
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </>
  )
}
