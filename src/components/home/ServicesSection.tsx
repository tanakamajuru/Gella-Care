import { SERVICES } from "@/lib/site"
import { SectionHeading } from "@/components/shared/SectionHeading"
import { ServiceCard } from "@/components/shared/ServiceCard"

export function ServicesSection() {
  return (
    <section className="container-page py-16 sm:py-20" id="services">
      <SectionHeading
        title="Our Services"
        subtitle="Flexible, person-centred support designed around each individual — at home, in supported living or out in the community."
      />
      <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((service) => (
          <ServiceCard key={service.slug} service={service} />
        ))}
      </div>
    </section>
  )
}
