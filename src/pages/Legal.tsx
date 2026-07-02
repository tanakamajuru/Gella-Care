import { PageHero } from "@/components/shared/PageHero"
import { CONTACT } from "@/lib/site"

type Section = { heading: string; body: string }

const PRIVACY: Section[] = [
  {
    heading: "Who we are",
    body: "Gella Care Services Ltd is a CQC registered care provider operating across Bedford and the surrounding areas. We are committed to protecting your personal information.",
  },
  {
    heading: "Information we collect",
    body: "We collect information you provide through our referral and contact forms, including names, contact details and details about support needs, in order to respond and deliver care.",
  },
  {
    heading: "How we use your information",
    body: "Your information is used solely to assess referrals, deliver and improve our services, and to communicate with you. We never sell your data to third parties.",
  },
  {
    heading: "Data security",
    body: "All information is handled securely and confidentially in line with UK GDPR and the Data Protection Act 2018.",
  },
  {
    heading: "Your rights",
    body: "You have the right to access, correct or request deletion of your personal data. To exercise these rights, please contact us using the details below.",
  },
]

const TERMS: Section[] = [
  {
    heading: "Use of this website",
    body: "This website is provided for general information about Gella Care Services. By using it you agree to these terms and conditions.",
  },
  {
    heading: "Accuracy of information",
    body: "We take care to ensure information is accurate and up to date, but we make no warranties about completeness. Service details may change over time.",
  },
  {
    heading: "No medical advice",
    body: "Content on this site is for information only and does not constitute medical or care advice. Always speak to a qualified professional regarding individual needs.",
  },
  {
    heading: "Intellectual property",
    body: "All content, branding and design on this website are the property of Gella Care Services Ltd unless otherwise stated.",
  },
  {
    heading: "Contact",
    body: "If you have any questions about these terms, please get in touch using the details below.",
  },
]

export function Legal({ kind }: { kind: "privacy" | "terms" }) {
  const isPrivacy = kind === "privacy"
  const sections = isPrivacy ? PRIVACY : TERMS

  return (
    <>
      <PageHero
        breadcrumb={isPrivacy ? "Privacy Policy" : "Terms & Conditions"}
        title={isPrivacy ? "Privacy Policy" : "Terms & Conditions"}
        subtitle="Last updated: June 2026"
      />
      <article className="container-page py-16 sm:py-20">
        <div className="mx-auto max-w-3xl space-y-8">
          {sections.map((s) => (
            <section key={s.heading}>
              <h2 className="text-xl font-bold">{s.heading}</h2>
              <p className="mt-2 text-sm leading-relaxed text-brand-ink">
                {s.body}
              </p>
            </section>
          ))}
          <div className="rounded-2xl bg-brand-cream p-6 text-sm text-brand-ink">
            <p className="font-semibold text-brand-navy">Contact us</p>
            <p className="mt-2">
              {CONTACT.email} · {CONTACT.phonesDisplay}
            </p>
          </div>
        </div>
      </article>
    </>
  )
}
