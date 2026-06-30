import { Link } from "react-router-dom"
import { ArrowRight, CalendarDays } from "lucide-react"
import { NEWS } from "@/lib/site"
import { PageHero } from "@/components/shared/PageHero"
import { Badge } from "@/components/ui/badge"
import { CtaBand } from "@/components/shared/CtaBand"

export function News() {
  const [featured, ...rest] = NEWS

  return (
    <>
      <PageHero
        breadcrumb="News"
        title="News & Updates"
        subtitle="The latest from Gella Care Services — our team, our community and our commitment to quality care."
      />

      <section className="container-page py-16 sm:py-20">
        {/* Featured */}
        <Link
          to={`/news/${featured.slug}`}
          className="group grid overflow-hidden rounded-3xl border border-border bg-card shadow-sm transition-all hover:shadow-xl lg:grid-cols-2"
        >
          <div className="h-64 overflow-hidden lg:h-auto">
            <img
              src={featured.image}
              alt={featured.title}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
          <div className="flex flex-col justify-center p-8">
            <Badge className="w-fit bg-brand-green-soft text-brand-green hover:bg-brand-green-soft">
              {featured.category}
            </Badge>
            <h2 className="mt-4 text-2xl font-bold">{featured.title}</h2>
            <p className="mt-3 text-sm leading-relaxed text-brand-ink">
              {featured.excerpt}
            </p>
            <p className="mt-4 flex items-center gap-2 text-xs text-brand-ink">
              <CalendarDays className="h-4 w-4" />
              {featured.date}
            </p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-green">
              Read more
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </span>
          </div>
        </Link>

        {/* Grid */}
        <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((post) => (
            <Link
              key={post.slug}
              to={`/news/${post.slug}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="h-48 overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <Badge className="w-fit bg-brand-green-soft text-brand-green hover:bg-brand-green-soft">
                  {post.category}
                </Badge>
                <h3 className="mt-3 text-lg font-bold">{post.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-brand-ink">
                  {post.excerpt}
                </p>
                <p className="mt-4 flex items-center gap-2 text-xs text-brand-ink">
                  <CalendarDays className="h-4 w-4" />
                  {post.date}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  )
}
