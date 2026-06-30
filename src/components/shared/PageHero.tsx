import { Link } from "react-router-dom"
import { ChevronRight } from "lucide-react"
import { HeartDivider } from "@/components/shared/SectionHeading"

export function PageHero({
  title,
  subtitle,
  breadcrumb,
}: {
  title: string
  subtitle?: string
  breadcrumb: string
}) {
  return (
    <section className="relative overflow-hidden bg-brand-navy">
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 30%, white 1px, transparent 1px), radial-gradient(circle at 70% 60%, white 1px, transparent 1px)",
          backgroundSize: "44px 44px",
        }}
        aria-hidden="true"
      />
      <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-brand-green/20 blur-3xl" />
      <div className="absolute -bottom-20 left-1/4 h-64 w-64 rounded-full bg-brand-purple/30 blur-3xl" />

      <div className="container-page relative py-16 text-center sm:py-20">
        <nav
          className="mb-5 flex items-center justify-center gap-1.5 text-sm text-white/70"
          aria-label="Breadcrumb"
        >
          <Link to="/" className="transition-colors hover:text-white">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="font-medium text-white">{breadcrumb}</span>
        </nav>
        <h1 className="text-3xl font-bold !text-white sm:text-5xl">{title}</h1>
        <div className="mt-4 flex justify-center">
          <HeartDivider className="text-brand-green" />
        </div>
        {subtitle && (
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/80">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  )
}
