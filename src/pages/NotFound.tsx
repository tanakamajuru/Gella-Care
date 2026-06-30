import { Link } from "react-router-dom"
import { Home, ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { HeartDivider } from "@/components/shared/SectionHeading"

export function NotFound() {
  return (
    <section className="container-page flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <p className="font-heading text-7xl font-extrabold text-brand-green">404</p>
      <h1 className="mt-4 text-3xl font-bold">Page not found</h1>
      <div className="mt-3">
        <HeartDivider />
      </div>
      <p className="mt-4 max-w-md text-brand-ink">
        Sorry, we couldn't find the page you're looking for. Let's get you back
        to safety.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button asChild size="lg" className="h-12 px-5">
          <Link to="/">
            <Home className="h-4 w-4" />
            Back to Home
          </Link>
        </Button>
        <Button
          asChild
          size="lg"
          variant="outline"
          className="h-12 border-brand-navy/20 px-5 text-brand-navy hover:bg-brand-navy hover:text-white"
        >
          <Link to="/contact">
            <ArrowLeft className="h-4 w-4" />
            Contact Us
          </Link>
        </Button>
      </div>
    </section>
  )
}
