import { useEffect, useState } from "react"
import { useLocation } from "react-router-dom"
import { Compass, Users, ShieldCheck } from "lucide-react"
import { APPROACH_POINTS, PROFESSIONAL_PARTNERS } from "@/lib/site"
import { SectionHeading } from "@/components/shared/SectionHeading"
import { ChecklistItem } from "@/components/shared/ChecklistItem"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const ITEM_IDS = [
  "our-approach",
  "working-with-professionals",
  "quality-compliance",
]

export function GuideSection() {
  const { hash } = useLocation()
  const [open, setOpen] = useState<string[]>([])

  // Open the relevant panel when a nav dropdown links to its anchor.
  useEffect(() => {
    const id = hash.replace("#", "")
    if (id && ITEM_IDS.includes(id)) {
      setOpen((prev) => (prev.includes(id) ? prev : [...prev, id]))
    }
  }, [hash])

  return (
    <section className="container-page py-16 sm:py-20" id="guide-information">
      <SectionHeading
        eyebrow="Guide & Information"
        title="How We Work & What to Expect"
        subtitle="Everything you need to know about our approach, our partnerships and our commitment to quality — expand any section to learn more."
      />

      <div className="mx-auto mt-12 max-w-3xl">
        <Accordion
          type="multiple"
          value={open}
          onValueChange={setOpen}
          className="space-y-4"
        >
          {/* Our Approach */}
          <AccordionItem
            value="our-approach"
            id="our-approach"
            className="scroll-mt-28 rounded-2xl border border-border bg-card px-5 shadow-sm"
          >
            <AccordionTrigger className="py-5 hover:no-underline">
              <span className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-green-soft text-brand-green">
                  <Compass className="h-5 w-5" />
                </span>
                <span className="text-left text-base font-bold text-brand-navy">
                  Our Approach
                </span>
              </span>
            </AccordionTrigger>
            <AccordionContent className="text-brand-ink">
              <p className="font-semibold text-brand-navy">
                Putting people at the centre of everything we do.
              </p>
              <p className="mt-2 leading-relaxed">
                Outstanding support starts by understanding the individual.
                Every care plan is developed collaboratively with the person,
                their family, healthcare professionals and commissioners. We
                focus on what matters most to each individual while promoting
                independence, dignity and positive long-term outcomes.
              </p>
              <p className="mt-4 font-medium text-brand-navy">
                Our approach encourages people to:
              </p>
              <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                {APPROACH_POINTS.map((p) => (
                  <ChecklistItem key={p} label={p} />
                ))}
              </ul>
            </AccordionContent>
          </AccordionItem>

          {/* Working with Professionals */}
          <AccordionItem
            value="working-with-professionals"
            id="working-with-professionals"
            className="scroll-mt-28 rounded-2xl border border-border bg-card px-5 shadow-sm"
          >
            <AccordionTrigger className="py-5 hover:no-underline">
              <span className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-purple-soft text-brand-purple">
                  <Users className="h-5 w-5" />
                </span>
                <span className="text-left text-base font-bold text-brand-navy">
                  Working Alongside Professionals
                </span>
              </span>
            </AccordionTrigger>
            <AccordionContent className="text-brand-ink">
              <p className="leading-relaxed">
                We work in close partnership with the professionals involved in
                each person's care. We regularly work with:
              </p>
              <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                {PROFESSIONAL_PARTNERS.map((p) => (
                  <ChecklistItem key={p} label={p} tone="purple" />
                ))}
              </ul>
              <p className="mt-4 leading-relaxed">
                Strong partnership working helps ensure coordinated, consistent
                and safe support for every individual.
              </p>
            </AccordionContent>
          </AccordionItem>

          {/* Quality & Compliance */}
          <AccordionItem
            value="quality-compliance"
            id="quality-compliance"
            className="scroll-mt-28 rounded-2xl border border-border bg-card px-5 shadow-sm"
          >
            <AccordionTrigger className="py-5 hover:no-underline">
              <span className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-navy/10 text-brand-navy">
                  <ShieldCheck className="h-5 w-5" />
                </span>
                <span className="text-left text-base font-bold text-brand-navy">
                  Quality &amp; Compliance
                </span>
              </span>
            </AccordionTrigger>
            <AccordionContent className="text-brand-ink">
              <p className="font-semibold text-brand-navy">
                Delivering care with confidence.
              </p>
              <p className="mt-2 leading-relaxed">
                As a CQC Registered Provider, we are committed to maintaining
                high standards of safety, governance and continuous improvement.
              </p>
              <p className="mt-3 leading-relaxed">
                We regularly review the quality of our services through
                supervision, audits, training, safeguarding oversight and
                service user feedback to ensure the support we provide remains
                safe, effective and responsive.
              </p>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </section>
  )
}
