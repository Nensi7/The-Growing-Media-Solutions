import { Briefcase, Users, Target, ArrowRight, UsersRound } from "lucide-react"
import Layout from "../components/Layout"
import { wrap, PageHead, CTA } from "../components/ui"
import { careers } from "../data/content"

const icons = [Briefcase, Users, Target]
export default function Careers() {
  return (
    <Layout current="/careers">
      <PageHead title="Join Our Team" badge="Careers" Icon={UsersRound} intro="Help us transform how businesses grow in the digital world" />
      <section className={`${wrap} py-14 sm:py-24`}>
        <h2 className="max-w-2xl text-3xl font-bold md:text-5xl">Why Join The Growing Media Solutions?</h2>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {careers.why.map((w, i) => { const I = icons[i]; return (
            <article key={w.t} className="rounded-3xl border border-navy-100 bg-white p-8"><span className="grid h-14 w-14 place-items-center rounded-2xl bg-navy-900 text-leaf-500"><I size={26} aria-hidden /></span><h3 className="mt-5 text-xl font-bold">{w.t}</h3><p className="mt-2 text-navy-700">{w.d}</p></article>) })}
        </div>
      </section>
      <section className="bg-leaf-100"><div className={`${wrap} grid gap-10 py-14 sm:py-24 lg:grid-cols-[1fr_1.6fr]`}>
        <h2 className="text-3xl font-bold md:text-5xl">Current Opportunities</h2>
        <div className="space-y-6">
          {careers.roles.map((r) => (
            <article key={r.t} className="rounded-3xl bg-white p-8 transition hover:shadow-lg">
              <h3 className="text-2xl font-bold">{r.t}</h3><p className="mt-1 text-sm font-semibold text-leaf-600">{r.meta}</p>
              <p className="mt-4 leading-relaxed text-navy-700">{r.d}</p>
              <a href="/contact" className="mt-5 inline-flex items-center gap-2 font-semibold text-navy-900 hover:text-leaf-600">Apply Now <ArrowRight size={16} aria-hidden /></a>
            </article>))}
        </div>
      </div></section>
      <section className={`${wrap} py-14 sm:py-24`}>
        <h2 className="text-3xl font-bold md:text-5xl">Our Culture</h2>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {careers.culture.map((c) => (<article key={c.t} className="rounded-3xl bg-navy-900 p-8 text-white"><h3 className="text-xl font-bold text-leaf-500">{c.t}</h3><p className="mt-3 text-navy-100">{c.d}</p></article>))}
        </div>
      </section>
      <CTA title="Ready to Build Something Great?" text="Reach out to us with your application or inquiry. We'd love to hear from you!" button="Get in Touch" />
    </Layout>
  )
}