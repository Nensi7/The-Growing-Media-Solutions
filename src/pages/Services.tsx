import { Check, Shield, TrendingUp, Users, Sparkles, ArrowRight } from "lucide-react"
import Layout from "../components/Layout"
import { wrap, PageHead, CTA, Row, Slot, btnDark, icons } from "../components/ui"
import { services, process, trust } from "../data/content"

const tIcons = [TrendingUp, Users, Shield]
export default function Services() {
  return (
    <Layout current="/services">
      <PageHead title="Our Services" badge="What we do" Icon={Sparkles} intro="Comprehensive digital marketing solutions designed to accelerate your growth and achieve measurable results" />
      <div className={`${wrap} space-y-16 py-14 sm:space-y-28 sm:py-24`}>
        {services.map((s, i) => { const Icon = icons[s.key]; return (
          <Row key={s.key} id={s.id} index={i} visual={<Slot src={s.image} alt={s.name} className="h-72 w-full rounded-3xl shadow-xl sm:h-[28rem]" />}>
            <Icon className="text-leaf-600" size={32} aria-hidden />
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">{s.name}</h2>
            <p className="mt-1 text-lg font-semibold text-leaf-600">{s.subtitle}</p>
            <p className="mt-4 max-w-prose leading-relaxed text-navy-700">{s.text}</p>
            <h3 className="mt-6 font-bold">Why Choose Us</h3>
            <ul className="mt-2 space-y-2">{s.why.map((x) => (<li key={x} className="flex gap-2 text-navy-700"><Shield size={18} className="mt-1 shrink-0 text-navy-900" aria-hidden />{x}</li>))}</ul>
            <h3 className="mt-6 font-bold">What's Included</h3>
            <ul className="mt-2 grid gap-2 sm:grid-cols-2">{s.features.map((x) => (<li key={x} className="flex gap-2 text-navy-700"><Check size={18} className="mt-1 shrink-0 text-leaf-600" aria-hidden />{x}</li>))}</ul>
            <h3 className="mt-6 font-bold">Benefits</h3>
            <ul className="mt-2 flex flex-wrap gap-2 text-sm">{s.benefits.map((x) => (<li key={x} className="rounded-full bg-leaf-100 px-3 py-1">{x}</li>))}</ul>
            <a href="/contact" className={`${btnDark} mt-7`}>Get Started <ArrowRight size={18} aria-hidden /></a>
          </Row>) })}
      </div>

      <section className="bg-leaf-100"><div className={`${wrap} py-14 sm:py-24`}>
        <h2 className="text-3xl font-bold md:text-5xl">How We Deliver Results</h2>
        <p className="mt-3 text-lg text-navy-700">Our proven process ensures success at every step</p>
        <ol className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {process.map((p, i) => (
            <li key={p.t} data-reveal className="rounded-3xl bg-white p-7">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-navy-900 font-display font-bold text-leaf-500">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-4 text-xl font-bold">{p.t}</h3><p className="mt-2 text-navy-700">{p.d}</p>
            </li>))}
        </ol>
        <div className="mt-10 grid gap-6 rounded-3xl bg-navy-900 p-8 text-white md:grid-cols-3">
          {trust.map((t, i) => { const I = tIcons[i]; return (<div key={t.t} className="text-center"><I className="mx-auto text-leaf-500" size={32} aria-hidden /><h3 className="mt-3 text-lg font-bold">{t.t}</h3><p className="mt-1 text-navy-100">{t.d}</p></div>) })}
        </div>
      </div></section>
      <CTA title="Ready to Transform Your Business?" text="Let's discuss your project and explore how we can help you achieve your growth goals." button="Schedule a Free Consultation" />
    </Layout>
  )
}