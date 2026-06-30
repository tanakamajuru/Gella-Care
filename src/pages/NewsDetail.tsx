import { Link, useParams, Navigate } from "react-router-dom"
import { ArrowLeft, CalendarDays } from "lucide-react"
import { NEWS } from "@/lib/site"
import { PageHero } from "@/components/shared/PageHero"
import { Badge } from "@/components/ui/badge"
import { CtaBand } from "@/components/shared/CtaBand"

export function NewsDetail() {
  const { slug } = useParams()
  const post = NEWS.find((p) => p.slug === slug)

  if (!post) return <Navigate to="/news" replace />

  const more = NEWS.filter((p) => p.slug !== post.slug).slice(0, 2)

  return (
    <>
      <PageHero breadcrumb="News" title={post.title} />

      <article className="container-page py-16 sm:py-20">
        <div className="mx-auto max-w-3xl">
          <div className="flex flex-wrap items-center gap-4">
            <Badge className="bg-brand-green-soft text-brand-green hover:bg-brand-green-soft">
              {post.category}
            </Badge>
            <span className="flex items-center gap-2 text-sm text-brand-ink">
              <CalendarDays className="h-4 w-4" />
              {post.date}
            </span>
          </div>

          <div className="mt-6 overflow-hidden rounded-3xl shadow-lg">
            <img
              src={post.image}
              alt={post.title}
              className="h-[320px] w-full object-cover"
            />
          </div>

          <div className="mt-8 space-y-4 text-base leading-relaxed text-brand-ink">
            <p className="text-lg font-medium text-brand-navy">{post.excerpt}</p>
            <p>
              At Gella Care Services, everything we do is rooted in our belief
              that people belong at the heart of care. This update reflects our
              ongoing commitment to delivering compassionate, person-centred
              support across Bedford and the surrounding areas.
            </p>
            <p>
              Our experienced and caring team works closely with individuals,
              families and professionals to ensure support is safe, reliable and
              tailored to each person's goals. We're proud of the difference our
              teams make every single day.
            </p>
            <p>
              To find out more about how we can support you or someone you care
              for, please get in touch with our friendly team — we're always
              happy to help.
            </p>
          </div>

          <Link
            to="/news"
            className="mt-10 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-green hover:text-brand-green-dark"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to all news
          </Link>
        </div>
      </article>

      {/* More posts */}
      <section className="bg-brand-cream py-16">
        <div className="container-page">
          <h2 className="text-center text-2xl font-bold">More News</h2>
          <div className="mt-8 grid gap-8 sm:grid-cols-2">
            {more.map((p) => (
              <Link
                key={p.slug}
                to={`/news/${p.slug}`}
                className="group flex overflow-hidden rounded-2xl border border-border bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
              >
                <img
                  src={p.image}
                  alt={p.title}
                  className="h-auto w-28 shrink-0 object-cover sm:w-36"
                />
                <div className="p-5">
                  <Badge className="bg-brand-green-soft text-brand-green hover:bg-brand-green-soft">
                    {p.category}
                  </Badge>
                  <h3 className="mt-2 text-base font-bold leading-snug">
                    {p.title}
                  </h3>
                  <p className="mt-1 text-xs text-brand-ink">{p.date}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
