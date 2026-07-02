import { useEffect, useState } from "react"
import { Link, NavLink, useLocation } from "react-router-dom"
import { ChevronDown, Menu, Phone } from "lucide-react"
import { NAV, CONTACT, type NavItem } from "@/lib/site"
import { Logo } from "@/components/shared/Logo"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { cn } from "@/lib/utils"

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [location.pathname])

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full bg-white transition-shadow duration-300",
        scrolled ? "shadow-md" : "shadow-sm",
      )}
    >
      <div className="mx-auto flex h-20 w-full max-w-[1320px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Logo />

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 whitespace-nowrap lg:flex">
          {NAV.map((item) =>
            item.children ? (
              <NavDropdown key={item.href} item={item} />
            ) : (
              <NavLink
                key={item.href}
                to={item.href}
                end={item.href === "/"}
                className={({ isActive }) =>
                  cn(
                    "relative rounded-md px-3 py-2 text-sm font-medium text-brand-navy transition-colors hover:text-brand-green",
                    "after:absolute after:bottom-0 after:left-3 after:right-3 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:bg-brand-green after:transition-transform hover:after:scale-x-100",
                    isActive && "text-brand-green after:scale-x-100",
                  )
                }
              >
                {item.label}
              </NavLink>
            ),
          )}
        </nav>

        {/* Call us block */}
        <div className="hidden items-center gap-3 xl:flex">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-green/10 text-brand-green">
            <Phone className="h-5 w-5" />
          </span>
          <div className="leading-tight">
            <p className="text-[0.7rem] font-medium uppercase tracking-wide text-brand-ink">
              Call Us Today
            </p>
            <a
              href={CONTACT.phoneHref}
              className="block text-lg font-bold text-brand-navy hover:text-brand-green"
            >
              {CONTACT.phonesDisplay}
            </a>
            <p className="text-[0.68rem] text-brand-ink/80">{CONTACT.hours}</p>
          </div>
        </div>

        {/* Mobile trigger */}
        <div className="flex items-center gap-2 lg:hidden">
          <Button asChild size="lg" className="h-10 px-4">
            <a href={CONTACT.phoneHref} aria-label="Call us">
              <Phone className="h-4 w-4" />
              <span className="hidden sm:inline">Call</span>
            </a>
          </Button>
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon-lg"
                className="h-10 w-10"
                aria-label="Open menu"
              >
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[88%] max-w-sm p-0">
              <SheetHeader className="border-b px-5 py-4">
                <SheetTitle asChild>
                  <Logo showTagline={false} />
                </SheetTitle>
              </SheetHeader>
              <MobileMenu />
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}

function NavDropdown({ item }: { item: NavItem }) {
  const location = useLocation()
  const isActive = location.pathname.startsWith(item.href)

  return (
    <div className="group relative">
      <NavLink
        to={item.href}
        className={cn(
          "relative flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium text-brand-navy transition-colors hover:text-brand-green",
          isActive && "text-brand-green",
        )}
      >
        {item.label}
        <ChevronDown className="h-4 w-4 transition-transform group-hover:rotate-180" />
      </NavLink>
      <div className="invisible absolute left-1/2 top-full z-50 w-72 -translate-x-1/2 pt-3 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
        <div className="overflow-hidden whitespace-normal rounded-xl border border-border bg-white p-2 shadow-xl">
          {item.children!.map((child) => (
            <Link
              key={child.href}
              to={child.href}
              className="block rounded-lg px-3 py-2.5 transition-colors hover:bg-brand-green-soft"
            >
              <span className="block text-sm font-semibold text-brand-navy">
                {child.label}
              </span>
              {child.description && (
                <span className="mt-0.5 block text-xs text-brand-ink">
                  {child.description}
                </span>
              )}
            </Link>
          ))}
          <Link
            to={item.href}
            className="mt-1 block rounded-lg bg-brand-navy px-3 py-2.5 text-center text-sm font-semibold text-white transition-colors hover:bg-brand-navy-deep"
          >
            View {item.label}
          </Link>
        </div>
      </div>
    </div>
  )
}

function MobileMenu() {
  return (
    <nav className="flex flex-col overflow-y-auto px-3 py-4">
      {NAV.map((item) =>
        item.children ? (
          <Accordion key={item.href} type="single" collapsible>
            <AccordionItem value={item.href} className="border-none">
              <AccordionTrigger className="rounded-lg px-3 py-3 text-base font-medium text-brand-navy hover:bg-brand-green-soft hover:no-underline">
                {item.label}
              </AccordionTrigger>
              <AccordionContent className="pb-1 pl-3">
                <Link
                  to={item.href}
                  className="block rounded-lg px-3 py-2 text-sm font-semibold text-brand-green"
                >
                  View {item.label}
                </Link>
                {item.children.map((child) => (
                  <Link
                    key={child.href}
                    to={child.href}
                    className="block rounded-lg px-3 py-2 text-sm text-brand-ink hover:bg-muted"
                  >
                    {child.label}
                  </Link>
                ))}
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        ) : (
          <NavLink
            key={item.href}
            to={item.href}
            end={item.href === "/"}
            className={({ isActive }) =>
              cn(
                "rounded-lg px-3 py-3 text-base font-medium text-brand-navy transition-colors hover:bg-brand-green-soft",
                isActive && "bg-brand-green-soft text-brand-green",
              )
            }
          >
            {item.label}
          </NavLink>
        ),
      )}
      <div className="mt-4 border-t px-3 pt-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-brand-ink">
          Call Us Today
        </p>
        <a
          href={CONTACT.phoneHref}
          className="mt-1 block text-xl font-bold text-brand-navy"
        >
          {CONTACT.phonesDisplay}
        </a>
        <p className="text-xs text-brand-ink">{CONTACT.hours}</p>
        <Button asChild className="mt-4 h-11 w-full">
          <Link to="/referrals">Make a Referral</Link>
        </Button>
      </div>
    </nav>
  )
}
