import { useState } from "react"
import { Check, ArrowUpRight, FileText } from "lucide-react"
import Layout from "../components/Layout"
import { wrap, PageHead, CTA, Slot, Row, btnPrimary } from "../components/ui"
import { cases } from "../data/content"

export default function CaseStudies() {
  const [filter, setFilter] = useState("all")
  const filters = [
    { id: "all", label: "All projects" },
    { id: "engineering", label: "Engineering Projects" },
    { id: "hr-consulting", label: "HR & Engineering" },
    { id: "healthcare", label: "Healthcare" },
  ]
  const visibleCases = filter === "all" ? [cases[0], cases[2], cases[1]] : cases.filter((c) => c.id === filter)
  return (
    <Layout current="/case-studies">
      <PageHead title="Case studies" badge="Real results" Icon={FileText} intro="Three clients, three starting points. Each began with little or no digital presence." />
      <nav aria-label="Case studies" className="sticky top-[68px] z-30 border-b border-navy-100 bg-white/95 py-3 backdrop-blur">
        <ul className={`${wrap} flex gap-3 overflow-x-auto text-sm font-semibold`}>
          {filters.map((item) => (
            <li key={item.id} className="shrink-0">
              <button type="button" onClick={() => setFilter(item.id)} aria-pressed={filter === item.id} className={`rounded-2xl border px-4 py-3 transition-all duration-300 hover:-translate-y-0.5 hover:border-leaf-500 hover:text-leaf-600 ${filter === item.id ? "border-navy-900 bg-navy-900 text-white shadow-lg" : "border-navy-100 bg-white text-navy-900"}`}>{item.label}</button>
            </li>
          ))}
        </ul>
      </nav>
      <div className={`${wrap} space-y-20 py-14 sm:space-y-32 sm:py-24`}>
        {visibleCases.map((c, i) => (
          <section key={c.id} id={c.id} className="case-filter-enter scroll-mt-36">
            <Row index={i} visual={<div className="overflow-hidden rounded-3xl border-2 border-navy-100 bg-navy-100/20 shadow-xl"><Slot src={c.image} alt={`${c.name} website`} fit="contain" className="aspect-[16/10] w-full" /></div>}>
              <p className="font-semibold text-leaf-600">{c.category}</p>
              <h2 className="mt-1 text-3xl font-bold md:text-5xl">{c.name}</h2>
              <p className="mt-4 max-w-prose leading-relaxed text-navy-700">{c.description}</p>
              <ul className="mt-5 flex flex-wrap gap-2 text-sm">{c.services.map((t) => (<li key={t} className="rounded-full bg-leaf-100 px-3 py-1">{t}</li>))}</ul>
              <a href={c.url} target="_blank" rel="noopener noreferrer" className={`${btnPrimary} mt-7`}>View site <ArrowUpRight size={18} aria-hidden /><span className="sr-only"> (opens in a new tab)</span></a>
            </Row>
            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              <div data-reveal className="rounded-3xl border border-navy-100 bg-white p-7"><h3 className="text-xl font-bold">The challenge</h3><p className="mt-3 leading-relaxed text-navy-700">{c.challenge}</p></div>
              <div data-reveal className="rounded-3xl border border-navy-100 bg-white p-7"><h3 className="text-xl font-bold">What we did</h3>
                <ul className="mt-3 space-y-3">{c.did.map((d) => (<li key={d} className="flex gap-2 text-navy-700"><Check size={18} className="mt-1 shrink-0 text-leaf-600" aria-hidden />{d}</li>))}</ul></div>
              <div data-reveal className="rounded-3xl bg-navy-900 p-7 text-white"><h3 className="text-xl font-bold">The outcome</h3><p className="mt-3 leading-relaxed text-navy-100">{c.outcome}</p></div>
            </div>
          </section>
        ))}
      </div>
      <CTA />
    </Layout>
  )
}