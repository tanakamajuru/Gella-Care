import { SERVICES } from "@/lib/site"
import { PageHero } from "@/components/shared/PageHero"
import { ServiceCard } from "@/components/shared/ServiceCard"
import { ReferralStepsSection } from "@/components/home/ReferralStepsSection"
import { CtaBand } from "@/components/shared/CtaBand"

export function Services() {
  return (
    <>
      <PageHero
        breadcrumb="Our Services"
        title="Our Services"
        subtitle="Flexible, person-centred support designed around each individual — at home, in supported living or out in the community."
      />

      <section className="container-page py-16 sm:py-20">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>
      </section>

      <div className="bg-brand-cream">
        <ReferralStepsSection withWorkingTogether={false} />
      </div>

      <CtaBand />
    </>
  )
}
