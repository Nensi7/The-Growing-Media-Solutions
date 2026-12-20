import { useState } from "react"
import { ArrowUpRight, BriefcaseBusiness, Globe2 } from "lucide-react"
import Layout from "../components/Layout"
import { wrap, PageHead, CTA, Slot, btnPrimary } from "../components/ui"
import { cases } from "../data/content"

const stats = [{ v: "03", l: "Featured projects" }, { v: "03", l: "Industries served" }, { v: "02", l: "Digital services" }, { v: "03", l: "Live websites" }]
export default function Portfolio() {
  const [sel, setSel] = useState<string | null>(null)
  const list = sel ? cases.filter((c) => c.id === sel) : cases
  return (
    <Layout current="/portfolio">
      <PageHead title="Digital projects, built for your growth" badge="Our Projects" Icon={BriefcaseBusiness} intro="From Engineering to Healthcare and HR Consulting, explore websites and digital marketing work shaped around each business and the people it serves.">
        <a href="/contact" className={btnPrimary}>Start a Project <ArrowUpRight size={18} aria-hidden /></a>
      </PageHead>
      <section className={`${wrap} -mt-8 relative z-10`} aria-label="Portfolio at a glance">
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-navy-100 bg-navy-100 shadow-xl md:grid-cols-4">
          {stats.map((s) => (<div key={s.l} className="bg-white p-6 text-center"><dd className="font-display text-4xl font-extrabold text-navy-900">{s.v}</dd><dt className="mt-1 text-sm text-navy-700">{s.l}</dt></div>))}
        </dl>
      </section>
      <section className={`${wrap} py-14 sm:py-20`}>
        <h2 className="text-3xl font-bold md:text-5xl">Work made for real-world growth</h2>
        <p className="mt-3 max-w-2xl text-lg text-navy-700">{sel ? "Explore the selected project. Choose its category again to view all projects." : "Explore how we help brands build a stronger digital presence across industries."}</p>
        <div className="mt-8 flex flex-wrap gap-3" role="group" aria-label="Filter projects by industry">
          {cases.map((c) => (
            <button key={c.id} type="button" aria-pressed={sel === c.id} onClick={() => setSel(sel === c.id ? null : c.id)}
              className={`rounded-full px-5 py-2.5 font-semibold transition ${sel === c.id ? "bg-navy-900 text-white" : "border border-navy-100 bg-white hover:border-leaf-500"}`}>{c.category}</button>
          ))}
        </div>
        <div className={`mt-10 grid gap-8 ${sel ? "" : "sm:grid-cols-2 xl:grid-cols-3"}`}>
          {list.map((c) => (
            <article key={c.id} className={`group overflow-hidden rounded-3xl border border-navy-100 bg-white transition hover:shadow-xl ${sel ? "lg:grid lg:grid-cols-2" : ""}`}>
              <Slot src={c.image} alt={`${c.name} website showcase`} className={`w-full object-top transition duration-500 group-hover:scale-[1.03] ${sel ? "h-72 lg:h-full" : "h-56"}`} />
              <div className="flex flex-col p-6 sm:p-8">
                <h3 className="text-2xl font-bold">{c.name}</h3>
                <p className="mt-1 font-semibold text-leaf-600">{c.category}</p>
                <p className="mt-4 leading-relaxed text-navy-700">{c.description}</p>
                <p className="mt-5 text-sm font-semibold text-navy-700">Services</p>
                <ul className="mt-2 flex flex-wrap gap-2">{c.services.map((s) => (<li key={s} className="inline-flex items-center gap-2 rounded-full bg-leaf-100 px-4 py-2 text-sm font-medium"><Globe2 size={15} aria-hidden />{s}</li>))}</ul>
                <div className="mt-6 flex flex-wrap gap-4">
                  <a href={c.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-semibold text-leaf-600 hover:underline">View site <ArrowUpRight size={16} aria-hidden /><span className="sr-only"> (opens in a new tab)</span></a>
                  <a href={`/case-studies#${c.id}`} className="font-semibold hover:underline">Read case study</a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
      <CTA />
    </Layout>
  )
}