import { HeartHandshake } from "lucide-react"
import { REFERRAL_STEPS } from "@/lib/site"
import { SectionHeading } from "@/components/shared/SectionHeading"

export function ReferralStepsSection({
  withWorkingTogether = true,
}: {
  withWorkingTogether?: boolean
}) {
  return (
    <section className="container-page py-16 sm:py-20" id="how-referrals-work">
      <SectionHeading
        title="How Referrals Work"
        subtitle="A simple, supportive process designed to make referrals smooth for families and professionals alike."
      />

      <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_auto]">
        <ol className="grid gap-y-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-x-2">
          {REFERRAL_STEPS.map((step, i) => {
            const Icon = step.icon
            return (
              <li
                key={step.number}
                className="relative flex flex-col items-center px-2 text-center"
              >
                {i < REFERRAL_STEPS.length - 1 && (
                  <span
                    className="absolute left-[60%] top-9 hidden h-px w-[80%] border-t-2 border-dashed border-brand-green/40 lg:block"
                    aria-hidden="true"
                  />
                )}
                <div className="relative">
                  <span className="flex h-[72px] w-[72px] items-center justify-center rounded-full border-2 border-brand-green/20 bg-brand-green-soft text-brand-navy">
                    <Icon className="h-8 w-8" />
                  </span>
                  <span className="absolute -right-1 -top-1 flex h-7 w-7 items-center justify-center rounded-full bg-brand-green text-xs font-bold text-white shadow">
                    {step.number}
                  </span>
                </div>
                <h3 className="mt-4 text-sm font-bold text-brand-navy">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-brand-ink">
                  {step.description}
                </p>
              </li>
            )
          })}
        </ol>

        {withWorkingTogether && (
          <div className="flex flex-col items-center justify-center rounded-2xl bg-brand-green-soft p-6 text-center lg:w-64">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-brand-green shadow-sm">
              <HeartHandshake className="h-6 w-6" />
            </span>
            <h3 className="mt-4 text-lg font-bold text-brand-navy">
              Working Together
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-brand-ink">
              We work closely with families, professionals and partner agencies
              for the best outcomes.
            </p>
          </div>
        )}
      </div>
    </section>
  )
}
