import { Zap, Lock, Users, CheckCircle, Info } from "lucide-react"
import Layout from "../components/Layout"
import { wrap, PageHead, CTA } from "../components/ui"
import { pillars, approach, whyUs } from "../data/content"

const pIcons = [Zap, Lock, Users]
export default function About() {
  return (
    <Layout current="/about">
      <PageHead title="About Us" badge="Who we are" Icon={Info} intro="We don't believe in one-size-fits-all marketing." />
      <section className={`${wrap} grid gap-10 py-14 sm:py-24 lg:grid-cols-[1.2fr_1fr] lg:gap-20`}>
        <p className="text-xl leading-relaxed text-navy-700">Every business has a unique story, market, and growth objective, and our strategies are built around that reality. With hands-on experience across multiple industries, we partner with businesses to create digital ecosystems that work cohesively, websites that convert, SEO that sustains growth, and social media that builds trust and recall.</p>
        <div data-reveal className="rounded-3xl bg-navy-900 p-8 text-white">
          <p className="text-lg leading-relaxed">Our team brings together strategic thinking, creative execution, and performance-driven marketing to help businesses establish authority and accelerate growth in competitive markets.</p>
          <p className="mt-6 font-display text-2xl font-bold text-leaf-500">We don't just execute, we understand, strategize, and scale.</p>
        </div>
      </section>

      <section className="bg-leaf-100"><div className={`${wrap} py-14 sm:py-24`}>
        <h2 className="text-3xl font-bold md:text-5xl">Our Approach</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {pillars.map((p, i) => { const I = pIcons[i]; return (
            <article key={p.t} className="rounded-3xl bg-white p-8"><I className="text-leaf-600" size={30} aria-hidden /><h3 className="mt-4 text-xl font-bold">{p.t}</h3><p className="mt-2 text-navy-700">{p.d}</p></article>) })}
        </div>
      </div></section>

      <section id="approach" className={`${wrap} scroll-mt-24 py-14 sm:py-24`}>
        <h2 className="max-w-3xl text-3xl font-bold md:text-5xl">A Structured Path to Sustainable Digital Growth</h2>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-navy-700">At The Growing Media Solutions, we believe growth is not the result of isolated marketing activities — it is the outcome of a well-defined strategy, consistent execution, and continuous optimisation.</p>
        <p className="mt-4 max-w-3xl leading-relaxed text-navy-700">Our approach is designed to help brands move from digital presence to digital performance, ensuring that every effort contributes meaningfully to business outcomes.</p>
        <ol className="mt-12 space-y-6">
          {approach.map((s, i) => (
            <li key={s.t} className="grid gap-6 rounded-3xl border border-navy-100 bg-white p-6 sm:p-10 md:grid-cols-[auto_1fr]">
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-navy-900 font-display text-2xl font-bold text-leaf-500">{i + 1}</span>
              <div>
                <h3 className="text-2xl font-bold">{s.t}</h3>
                <p className="mt-1 text-lg font-semibold text-leaf-600">{s.d}</p>
                <ul className="mt-4 space-y-2">{s.list.map((x) => (<li key={x} className="flex gap-3 text-navy-700"><CheckCircle size={20} className="mt-0.5 shrink-0 text-leaf-600" aria-hidden />{x}</li>))}</ul>
                <p className="mt-4 italic text-navy-700">{s.note}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-navy-900 text-white"><div className={`${wrap} py-14 sm:py-24`}>
        <h2 className="max-w-3xl text-3xl font-bold md:text-5xl">Why The Growing Media Solutions?</h2>
        <ul className="mt-10 grid gap-4 md:grid-cols-2">
          {whyUs.map((r) => (<li key={r} data-reveal className="flex gap-4 rounded-2xl border border-white/15 bg-white/5 p-6"><CheckCircle className="mt-1 shrink-0 text-leaf-500" aria-hidden />{r}</li>))}
        </ul>
      </div></section>
      <CTA title="Ready for Sustainable Digital Growth?" text="Let's partner to build a digital strategy that works cohesively across all channels." button="Get Started Today" />
    </Layout>
  )
}