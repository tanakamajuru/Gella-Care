import { WHY_CHOOSE } from "@/lib/site"
import { TestimonialCarousel } from "@/components/home/TestimonialCarousel"

export function WhyChooseSection() {
  return (
    <section className="bg-brand-cream py-16 sm:py-20">
      <div className="container-page grid gap-10 lg:grid-cols-2 lg:items-center">
        {/* Why choose */}
        <div>
          <h2 className="text-2xl font-bold sm:text-3xl">
            Why Families &amp; Professionals Choose Gella Care
          </h2>
          <div className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
            {WHY_CHOOSE.map(({ label, icon: Icon }) => (
              <div key={label} className="flex flex-col items-center text-center">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-brand-green shadow-sm">
                  <Icon className="h-7 w-7" />
                </span>
                <span className="mt-3 text-xs font-semibold leading-snug text-brand-navy">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonial */}
        <TestimonialCarousel />
      </div>
    </section>
  )
}
