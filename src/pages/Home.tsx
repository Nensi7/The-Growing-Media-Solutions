import { ArrowUpRight, ArrowRight } from "lucide-react"
import Layout from "../components/Layout"
import { wrap, btnPrimary, btnDark, Slot, Row, CTA, icons } from "../components/ui"
import { services, cases } from "../data/content"

export default function Home() {
  return (
    <Layout current="/">
      <section className="relative overflow-hidden bg-navy-900 text-white">
        <div aria-hidden className="absolute inset-0 opacity-[0.07]" style={{ backgroundImage: "linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)", backgroundSize: "56px 56px" }} />
        <div aria-hidden className="drift absolute -right-24 -top-24 h-[28rem] w-[28rem] rounded-full bg-leaf-500/25 blur-3xl" />
        <div className={`${wrap} relative grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-[1.1fr_1fr] lg:py-28`}>
          <div>
            <p className="hero-in mb-6 inline-flex rounded-full border border-leaf-500/50 bg-leaf-500/10 px-4 py-2 text-sm font-semibold text-leaf-500">Growing Your Digital Presence</p>
            <h1 className="hero-in text-balance text-[2.75rem] font-extrabold leading-[1.02] [animation-delay:.1s] sm:text-6xl xl:text-7xl">Your Growth, Our Mission</h1>
            <p className="hero-in mt-6 max-w-xl text-base text-navy-100 [animation-delay:.2s] sm:text-lg">Welcome to The Growing Media Solutions. We're a passionate team dedicated to delivering exceptional digital marketing results. We're just getting started, but our expertise is proven and our commitment is unwavering.</p>
            <div className="hero-in mt-9 flex flex-col gap-3 [animation-delay:.3s] sm:flex-row sm:gap-4">
              <a href="/contact" className={btnPrimary}>Let's Start <ArrowRight size={18} aria-hidden /></a>
              <a href="/about#approach" className="inline-flex justify-center rounded-full border border-white/40 px-7 py-3.5 font-semibold transition hover:bg-white/10">Our Approach</a>
            </div>
            <p className="hero-in mt-10 border-t border-white/15 pt-6 [animation-delay:.4s]"><span className="font-display text-5xl font-extrabold text-leaf-500">100%</span><span className="mt-1 block text-navy-100">Commitment to Growth</span></p>
          </div>
          <div className="hero-in [animation-delay:.45s]">
            <div className="rounded-3xl border border-white/15 bg-white/5 p-5 backdrop-blur sm:p-7">
              <svg viewBox="0 0 400 230" className="w-full" role="img" aria-label="A line chart rising steadily to the right">
                {[50, 100, 150, 200].map((y) => (<line key={y} x1="0" x2="400" y1={y} y2={y} stroke="#fff" strokeOpacity=".12" />))}
                <path className="draw" d="M8 205 L85 158 L135 178 L225 98 L285 118 L368 38" fill="none" stroke="#8ab93c" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
                <polygon className="pop" points="392,12 346,26 378,62" fill="#8ab93c" />
              </svg>
              <ul className="mt-4 grid gap-2 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
                {cases.map((c) => (
                  <li key={c.id}><a href={`/case-studies#${c.id}`} className="flex h-full items-center justify-between gap-2 rounded-xl bg-white/10 px-4 py-3 transition hover:bg-leaf-500 hover:text-navy-950">
                    <span><span className="block font-display font-bold leading-tight">{c.name}</span><span className="text-xs opacity-80">{c.category}</span></span>
                    <ArrowUpRight size={16} aria-hidden className="shrink-0" /></a></li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className={`${wrap} py-16 sm:py-24`}>
        <h2 className="text-3xl font-bold md:text-5xl">Our Services</h2>
        <p className="mt-4 max-w-2xl text-lg text-navy-700">Comprehensive digital solutions tailored to fuel your business growth</p>
        <div className="mt-14 space-y-16 sm:space-y-24">
          {services.map((s, i) => { const Icon = icons[s.key]; return (
            <Row key={s.key} index={i} visual={<Slot src={s.image} alt={s.name} className="h-64 w-full rounded-3xl sm:h-80" />}>
              <Icon className="text-leaf-600" size={30} aria-hidden />
              <h3 className="mt-4 text-2xl font-bold md:text-3xl">{s.name}</h3>
              <p className="mt-3 max-w-md leading-relaxed text-navy-700">{s.short}</p>
              <a href={`/services#${s.id}`} className="mt-5 inline-flex items-center gap-1 font-semibold text-leaf-600 hover:underline">What's included <ArrowUpRight size={16} aria-hidden /></a>
            </Row>) })}
        </div>
        <div className="mt-14 flex justify-center"><a href="/services" className={btnDark}>Explore Services <ArrowRight size={18} aria-hidden /></a></div>
      </section>

      <section className="bg-leaf-100"><div className={`${wrap} py-16 sm:py-24`}>
        <h2 className="text-3xl font-bold md:text-5xl">Trusted Clients</h2>
        <p className="mt-4 max-w-2xl text-lg text-navy-700">Businesses in engineering, healthcare and HR consulting that we've built a digital presence for.</p>
        <div className="mt-10 grid items-stretch gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {cases.map((c) => (
            <a key={c.id} href={`/case-studies#${c.id}`} data-reveal className="trusted-card group flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-sm">
              <div className="trusted-card-image m-3 overflow-hidden rounded-[1.25rem] bg-navy-100/40">
                <Slot src={c.image} alt={`${c.name} website`} fit="contain" className="aspect-[16/10] w-full object-center" />
              </div>
              <div className="px-6 pb-6 pt-3"><p className="text-sm font-semibold text-leaf-600">{c.category}</p><h3 className="text-xl font-bold">{c.name}</h3></div>
            </a>
          ))}
        </div>
      </div></section>
      <CTA />
    </Layout>
  )
}