import { useCallback, useEffect, useState } from "react"
import { Quote } from "lucide-react"
import { TESTIMONIALS, TESTIMONIAL_IMAGE } from "@/lib/site"
import { cn } from "@/lib/utils"

export function TestimonialCarousel() {
  const [active, setActive] = useState(0)
  const count = TESTIMONIALS.length

  const next = useCallback(() => setActive((a) => (a + 1) % count), [count])

  useEffect(() => {
    const id = setInterval(next, 6000)
    return () => clearInterval(id)
  }, [next])

  const t = TESTIMONIALS[active]

  return (
    <div className="overflow-hidden rounded-3xl border border-border bg-white shadow-sm">
      <div className="grid sm:grid-cols-[1.2fr_1fr]">
        <div className="flex flex-col justify-between p-7">
          <div>
            <Quote className="h-9 w-9 text-brand-green/30" />
            <p className="mt-3 text-base font-medium leading-relaxed text-brand-navy">
              {t.quote}
            </p>
            <p className="mt-4 text-sm font-semibold text-brand-green">
              – {t.author}
            </p>
          </div>
          <div
            className="mt-6 flex gap-2"
            role="tablist"
            aria-label="Testimonials"
          >
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                role="tab"
                aria-selected={i === active}
                aria-label={`Show testimonial ${i + 1}`}
                onClick={() => setActive(i)}
                className={cn(
                  "h-2.5 rounded-full transition-all",
                  i === active
                    ? "w-6 bg-brand-green"
                    : "w-2.5 bg-brand-navy/20 hover:bg-brand-navy/40",
                )}
              />
            ))}
          </div>
        </div>
        <div className="relative hidden sm:block">
          <img
            src={TESTIMONIAL_IMAGE}
            alt="A family supported by Gella Care"
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
        </div>
      </div>
    </div>
  )
}
