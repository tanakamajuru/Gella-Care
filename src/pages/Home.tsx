import { Hero } from "@/components/home/Hero"
import { ServicesSection } from "@/components/home/ServicesSection"
import { SupportSection } from "@/components/home/SupportSection"
import { GuideSection } from "@/components/home/GuideSection"
import { ReferralStepsSection } from "@/components/home/ReferralStepsSection"
import { WhyChooseSection } from "@/components/home/WhyChooseSection"
import { CtaBand } from "@/components/shared/CtaBand"

export function Home() {
  return (
    <>
      <Hero />
      <ServicesSection />
      <SupportSection />
      <GuideSection />
      <ReferralStepsSection />
      <WhyChooseSection />
      <CtaBand />
    </>
  )
}
