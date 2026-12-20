import { useState, type ReactNode } from "react"
import { Globe, Search, Share2, UserRound, type LucideIcon } from "lucide-react"

export const wrap = "mx-auto max-w-7xl px-5 sm:px-6"
export const btnPrimary = "inline-flex items-center justify-center gap-2 rounded-full bg-leaf-500 px-7 py-3.5 font-semibold text-navy-950 transition hover:bg-leaf-600 hover:text-white"
export const btnDark = "inline-flex items-center justify-center gap-2 rounded-full bg-navy-900 px-7 py-3.5 font-semibold text-white transition hover:bg-navy-700"
export const icons = { web: Globe, seo: Search, social: Share2, brand: UserRound }

export function Slot({ src, alt, className = "", fit = "cover" }: { src: string; alt: string; className?: string; fit?: "cover" | "contain" }) {
  const [failed, setFailed] = useState(false)
  if (failed)
    return <div role="img" aria-label={alt} className={`grid place-items-center bg-navy-900 p-6 text-center text-sm text-navy-100 ${className}`}>Add image: public{src}</div>
  return <img src={src} alt={alt} onError={() => setFailed(true)} className={`${fit === "contain" ? "object-contain" : "object-cover"} ${className}`} />
}

export function PageHead({ title, intro, badge, Icon, children }: { title: string; intro: string; badge?: string; Icon?: LucideIcon; children?: ReactNode }) {
  return (
    <section className="relative isolate overflow-hidden bg-navy-950 text-white">
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-br from-navy-900 via-navy-950 to-navy-900" />
      <div aria-hidden className="absolute inset-0 -z-10 opacity-[0.07]" style={{ backgroundImage: "linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)", backgroundSize: "56px 56px" }} />
      <div aria-hidden className="drift absolute -left-24 top-8 -z-10 h-72 w-72 rounded-full bg-leaf-500/20 blur-3xl" />
      <svg aria-hidden viewBox="0 0 600 400" className="absolute right-0 top-0 -z-10 hidden h-full w-1/2 lg:block" preserveAspectRatio="xMaxYMid slice">
        {[90, 160, 230].map((r) => (<circle key={r} cx="450" cy="200" r={r} fill="none" stroke="#fff" strokeOpacity=".09" />))}
        <path className="draw" d="M270 300 L350 240 L395 262 L470 180 L520 200 L585 120" fill="none" stroke="#8ab93c" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
        <polygon className="pop" points="596,96 556,106 584,140" fill="#8ab93c" />
      </svg>
      <div className={`${wrap} relative py-16 sm:py-24 md:py-28`}>
        {badge && (
          <p className="hero-in mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-leaf-500 backdrop-blur">
            {Icon && <Icon size={16} aria-hidden />}{badge}
          </p>
        )}
        <h1 className="hero-in max-w-3xl text-balance text-[2.25rem] font-extrabold leading-[1.05] [animation-delay:.1s] sm:text-5xl md:text-6xl">{title}</h1>
        <p className="hero-in mt-6 max-w-2xl text-base text-navy-100 [animation-delay:.2s] sm:text-lg">{intro}</p>
        {children && <div className="hero-in mt-8 flex flex-wrap gap-3 [animation-delay:.3s]">{children}</div>}
      </div>
      <div aria-hidden className="h-1 bg-gradient-to-r from-transparent via-leaf-500 to-transparent opacity-60" />
    </section>
  )
}

export function CTA({ title = "Ready to Boost Your Business?", text = "Let's collaborate to achieve your digital marketing goals.", button = "Contact Us" }: { title?: string; text?: string; button?: string }) {
  return (
    <section className={`${wrap} py-14 sm:py-20`}>
      <div data-reveal className="relative overflow-hidden rounded-3xl bg-navy-900 p-8 text-white md:p-14">
        <div aria-hidden className="drift absolute -right-16 -top-16 h-64 w-64 rounded-full bg-leaf-500/25 blur-3xl" />
        <div className="relative flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div><h2 className="max-w-xl text-3xl font-bold md:text-4xl">{title}</h2><p className="mt-3 max-w-xl text-navy-100">{text}</p></div>
          <a href="/contact" className={btnPrimary}>{button}</a>
        </div>
      </div>
    </section>
  )
}

/* Zigzag row: visual and text swap sides on every other row (desktop). */
export function Row({ index, visual, children, id }: { index: number; visual: ReactNode; children: ReactNode; id?: string }) {
  return (
    <article id={id} className="grid scroll-mt-24 items-center gap-8 lg:grid-cols-2 lg:gap-20">
      <div className={index % 2 ? "lg:order-2" : ""}>{visual}</div>
      <div>{children}</div>
    </article>
  )
}

const art: Record<string, ReactNode> = {
  web: (<><rect x="30" y="35" width="240" height="160" rx="14" fill="#fff" /><rect x="30" y="35" width="240" height="28" rx="14" fill="#8ab93c" /><rect x="50" y="82" width="110" height="14" rx="7" fill="#15224a" /><rect x="50" y="108" width="170" height="8" rx="4" fill="#2a3a73" opacity=".4" /><rect x="50" y="124" width="140" height="8" rx="4" fill="#2a3a73" opacity=".4" /><rect x="50" y="152" width="72" height="26" rx="13" fill="#8ab93c" /></>),
  seo: (<><rect x="40" y="140" width="36" height="55" rx="6" fill="#2a3a73" /><rect x="92" y="110" width="36" height="85" rx="6" fill="#2a3a73" /><rect x="144" y="80" width="36" height="115" rx="6" fill="#8ab93c" /><circle cx="214" cy="84" r="34" fill="none" stroke="#fff" strokeWidth="10" /><path d="M238 110 L266 140" stroke="#fff" strokeWidth="10" strokeLinecap="round" /></>),
  social: (<><rect x="30" y="40" width="170" height="70" rx="20" fill="#fff" /><rect x="100" y="125" width="170" height="70" rx="20" fill="#8ab93c" /><rect x="50" y="62" width="90" height="10" rx="5" fill="#15224a" /><rect x="50" y="82" width="60" height="8" rx="4" fill="#2a3a73" opacity=".4" /><rect x="120" y="147" width="90" height="10" rx="5" fill="#15224a" /><rect x="120" y="167" width="60" height="8" rx="4" fill="#15224a" opacity=".4" /></>),
  brand: (<><circle cx="150" cy="95" r="46" fill="#fff" /><circle cx="150" cy="80" r="16" fill="#15224a" /><path d="M118 125 q32 -28 64 0" fill="#15224a" /><rect x="70" y="170" width="160" height="26" rx="13" fill="#8ab93c" /></>),
}
export function Art({ kind }: { kind: string }) {
  return (
    <svg viewBox="0 0 300 230" role="img" aria-label={`${kind} illustration`} className="w-full rounded-3xl bg-navy-900">
      <circle cx="260" cy="30" r="60" fill="#8ab93c" opacity=".18" />
      {art[kind]}
    </svg>
  )
}