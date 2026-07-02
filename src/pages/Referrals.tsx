import { useState } from "react"
import { CheckCircle2, FileText, Phone, Mail } from "lucide-react"
import { CONTACT } from "@/lib/site"
import { PageHero } from "@/components/shared/PageHero"
import { ReferralStepsSection } from "@/components/home/ReferralStepsSection"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

export function Referrals() {
  const [submitted, setSubmitted] = useState(false)
  const [sending, setSending] = useState(false)
  const [error, setError] = useState<string | null>(null)

  return (
    <>
      <PageHero
        breadcrumb="Referrals"
        title="Make a Referral"
        subtitle="Refer securely in minutes. Our team will be in touch to discuss needs, suitability and next steps."
      />

      <ReferralStepsSection withWorkingTogether={false} />

      <section className="bg-brand-cream py-16 sm:py-20">
        <div className="container-page grid gap-10 lg:grid-cols-[1fr_1.3fr]">
          {/* Aside */}
          <div className="space-y-6">
            <div className="rounded-3xl bg-gradient-to-br from-brand-navy to-brand-purple p-8 text-white">
              <FileText className="h-10 w-10 text-brand-green" />
              <h2 className="mt-4 text-2xl font-bold !text-white">
                Prefer to talk first?
              </h2>
              <p className="mt-2 text-sm text-white/80">
                Our friendly team is happy to talk through a referral and answer
                any questions before you submit anything.
              </p>
              <div className="mt-6 space-y-4">
                <a
                  href={CONTACT.phoneHref}
                  className="flex items-center gap-3 text-sm font-medium hover:opacity-90"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10">
                    <Phone className="h-5 w-5" />
                  </span>
                  {CONTACT.phonesDisplay}
                </a>
                <a
                  href={CONTACT.emailHref}
                  className="flex items-center gap-3 text-sm font-medium hover:opacity-90"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10">
                    <Mail className="h-5 w-5" />
                  </span>
                  {CONTACT.email}
                </a>
              </div>
            </div>
            <div className="rounded-3xl border border-border bg-white p-6 text-sm text-brand-ink shadow-sm">
              <p className="font-semibold text-brand-navy">
                Your information is safe
              </p>
              <p className="mt-2 leading-relaxed">
                All referrals are handled securely and confidentially in line with
                data protection regulations.
              </p>
            </div>
          </div>

          {/* Form */}
          <div className="rounded-3xl border border-border bg-white p-8 shadow-sm">
            {submitted ? (
              <div className="flex h-full flex-col items-center justify-center py-10 text-center">
                <CheckCircle2 className="h-16 w-16 text-brand-green" />
                <h2 className="mt-4 text-2xl font-bold">Referral received</h2>
                <p className="mt-2 max-w-sm text-sm text-brand-ink">
                  Thank you. Our team will review the details and be in touch
                  within one working day.
                </p>
                <Button
                  className="mt-6 h-11 px-5"
                  onClick={() => setSubmitted(false)}
                >
                  Submit another referral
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
                    data.append("formType", "referral")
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
                      "Sorry, we couldn't send your referral. Please try again, or email us directly at admin@gellacareservices.net.",
                    )
                  } finally {
                    setSending(false)
                  }
                }}
              >
                <h2 className="text-xl font-bold">Referral Form</h2>
                <p className="text-sm text-brand-ink">
                  Fields marked with * are required.
                </p>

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
                  <Field id="yourName" label="Your name *">
                    <Input
                      id="yourName"
                      name="your_name"
                      required
                      placeholder="Jane Doe"
                    />
                  </Field>
                  <Field id="role" label="Your role">
                    <Input
                      id="role"
                      name="role"
                      placeholder="e.g. Social Worker, Family Member"
                    />
                  </Field>
                  <Field id="email" label="Email *">
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      required
                      placeholder="you@example.com"
                    />
                  </Field>
                  <Field id="phone" label="Phone *">
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      placeholder="01234 567 890"
                    />
                  </Field>
                  <Field id="personName" label="Name of person referred">
                    <Input
                      id="personName"
                      name="person_name"
                      placeholder="Full name"
                    />
                  </Field>
                  <Field id="service" label="Service required">
                    <select
                      id="service"
                      name="service"
                      className="h-9 w-full rounded-lg border border-input bg-background px-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
                      defaultValue=""
                    >
                      <option value="" disabled>
                        Select a service
                      </option>
                      <option>Supported Living</option>
                      <option>Home Care</option>
                      <option>Outreach Support</option>
                      <option>Not sure yet</option>
                    </select>
                  </Field>
                </div>

                <Field id="details" label="Tell us about the support needed *">
                  <Textarea
                    id="details"
                    name="details"
                    required
                    rows={5}
                    placeholder="A brief overview of needs, current situation and any urgency…"
                  />
                </Field>

                <label className="flex items-start gap-2 text-sm text-brand-ink">
                  <input
                    type="checkbox"
                    name="consent"
                    required
                    className="mt-1 h-4 w-4 rounded border-input accent-brand-green"
                  />
                  <span>
                    I consent to Gella Care Services contacting me about this
                    referral. *
                  </span>
                </label>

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
                  {sending ? "Sending…" : "Submit Referral"}
                </Button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  )
}

function Field({
  id,
  label,
  children,
}: {
  id: string
  label: string
  children: React.ReactNode
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id} className="text-brand-navy">
        {label}
      </Label>
      {children}
    </div>
  )
}
