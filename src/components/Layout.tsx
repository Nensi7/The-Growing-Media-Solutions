import { useEffect, useLayoutEffect, useState, type ReactNode } from "react"
import { Linkedin, Mail, Menu, X } from "lucide-react"

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/case-studies", label: "Case studies" },
  { href: "/careers", label: "Careers" },
]

export default function Layout({ children, current = "" }: { children: ReactNode; current?: string }) {
  const [open, setOpen] = useState(false)
  const [closing, setClosing] = useState(false)
  const closeMenu = () => {
    if (!open || closing) return
    setClosing(true)
    window.setTimeout(() => {
      setOpen(false)
      setClosing(false)
    }, 320)
  }
  useLayoutEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("main h1, main h2, main h3, main p, main article, main details, main form, main [data-reveal]"))
    const io = new IntersectionObserver((entries) => entries.forEach((e) => e.target.classList.toggle("in", e.isIntersecting)), { threshold: 0.12, rootMargin: "0px 0px -40px 0px" })
    els.forEach((el) => {
      const i = Array.prototype.indexOf.call(el.parentElement?.children ?? [], el)
      el.style.transitionDelay = `${Math.min(i, 4) * 55}ms`
      el.classList.add("rv"); io.observe(el)
    })
    return () => io.disconnect()
  }, [])
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : ""
    const esc = (e: KeyboardEvent) => e.key === "Escape" && closeMenu()
    const mq = window.matchMedia("(min-width: 1024px)")
    const wide = () => {
      if (mq.matches) {
        setOpen(false)
        setClosing(false)
      }
    }
    window.addEventListener("keydown", esc); mq.addEventListener("change", wide)
    return () => { window.removeEventListener("keydown", esc); mq.removeEventListener("change", wide); document.body.style.overflow = "" }
  }, [open, closing])
  return (
    <>
      <header className="sticky top-0 z-50 border-b border-navy-100 bg-paper/90 backdrop-blur">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3" aria-label="Main">
          <a href="/" aria-label="The Growing Media Solutions, home">
            <img src="/logo.png" alt="The Growing Media Solutions" className="h-9 w-auto sm:h-11" />
          </a>
          <ul className="hidden items-center gap-8 text-sm font-medium lg:flex">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  aria-current={current === l.href ? "page" : undefined}
                  className="py-2 text-navy-900 transition hover:text-leaf-600 aria-[current=page]:border-b-2 aria-[current=page]:border-leaf-500"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a href="/contact" className="hidden rounded-full bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-navy-700 sm:inline-block">
            Contact us
          </a>
          <button onClick={() => open ? closeMenu() : (setClosing(false), setOpen(true))} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"} className="grid h-11 w-11 place-items-center rounded-full bg-navy-900 text-white transition duration-300 hover:scale-105 hover:bg-navy-700 lg:hidden">
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>
      </header>
      {open && (
        <>
          <button aria-label="Close menu" onClick={closeMenu} className={`fixed inset-0 z-40 bg-navy-950/55 backdrop-blur-sm lg:hidden ${closing ? "menu-backdrop-out" : "menu-backdrop-in"}`} />
          <div id="mobile-menu" role="dialog" aria-label="Site menu" className={`fixed right-0 top-0 z-40 h-dvh w-[78vw] max-w-md overflow-y-auto bg-navy-900 px-6 pb-10 pt-24 text-white shadow-2xl lg:hidden ${closing ? "menu-panel-out" : "menu-panel-in"}`}>
            <ul>
              {[...links, { href: "/contact", label: "Contact us" }].map((l, i) => (
                <li key={l.href} className="hero-in" style={{ animationDelay: `${60 + i * 50}ms` }}>
                  <a href={l.href} onClick={closeMenu} aria-current={current === l.href ? "page" : undefined} className="flex items-center justify-between border-b border-white/10 py-4 font-display text-2xl font-bold transition duration-300 hover:translate-x-1 hover:text-leaf-500 aria-[current=page]:text-leaf-500">{l.label}<span aria-hidden className="text-leaf-500">→</span></a>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-sm text-navy-100">business@thegrowingmedia.com<br />+91 7043682628</p>
          </div>
        </>
      )}
      <main>{children}</main>
      <footer className="bg-navy-950 text-navy-100">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-display text-2xl font-bold text-white">The Growing Media Solutions</p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed">Websites, search and social media for businesses that are building their first or next digital presence.</p>
          </div>
          <div>
            <h2 className="mb-5 font-display text-lg font-bold text-white">Services</h2>
            <ul className="space-y-3 text-sm">
              <li><a className="transition hover:text-leaf-500" href="/services#web-dev">Web Development</a></li>
              <li><a className="transition hover:text-leaf-500" href="/services#seo">SEO</a></li>
              <li><a className="transition hover:text-leaf-500" href="/services#social">Social Media</a></li>
              <li><a className="transition hover:text-leaf-500" href="/services#personal-branding">Personal Branding</a></li>
            </ul>
          </div>
          <div>
            <h2 className="mb-5 font-display text-lg font-bold text-white">Company</h2>
            <ul className="space-y-3 text-sm">
              <li><a className="transition hover:text-leaf-500" href="/">Home</a></li>
              <li><a className="transition hover:text-leaf-500" href="/about">About Us</a></li>
              <li><a className="transition hover:text-leaf-500" href="/services">Services</a></li>
              <li><a className="transition hover:text-leaf-500" href="/portfolio">Portfolio</a></li>
              <li><a className="transition hover:text-leaf-500" href="/case-studies">Case Studies</a></li>
              <li><a className="transition hover:text-leaf-500" href="/about#approach">Our Approach</a></li>
              <li><a className="transition hover:text-leaf-500" href="/careers">Careers</a></li>
              <li><a className="transition hover:text-leaf-500" href="/contact">Contact Us</a></li>
            </ul>
          </div>
          <div>
            <h2 className="mb-5 font-display text-lg font-bold text-white">Get in Touch</h2>
            <ul className="space-y-4 text-sm">
              <li>
                <a className="flex items-center gap-3 break-all transition hover:text-leaf-500" href="mailto:business@thegrowingmedia.com">
                  <Mail size={20} className="shrink-0" aria-hidden />
                  <span>business@thegrowingmedia.com</span>
                </a>
              </li>
              <li>
                <a className="flex items-center gap-3 leading-5 transition hover:text-leaf-500" href="https://www.linkedin.com/company/the-growing-media-solutions/posts/" target="_blank" rel="noopener noreferrer" aria-label="Visit The Growing Media Solutions LinkedIn profile">
                  <Linkedin size={20} className="shrink-0 self-center" aria-hidden />
                  <span>Visit LinkedIn Profile</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 border-t border-white/10 px-6 py-5 text-xs sm:flex-row"><p>© {new Date().getFullYear()} The Growing Media Solutions</p><p className="flex gap-5"><a className="hover:text-leaf-500" href="/privacy">Privacy Policy</a><a className="hover:text-leaf-500" href="/terms">Terms of Service</a></p></div>
      </footer>
    </>
  )
}