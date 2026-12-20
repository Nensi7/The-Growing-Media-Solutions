import { FileText, Eye, Lock, CheckCircle, AlertCircle, Mail, type LucideIcon } from "lucide-react"
import Layout from "./Layout"
import { wrap, PageHead, btnDark } from "./ui"
import { updated, type Sec } from "../data/legal"
import type { ReactNode } from "react"

const ic = { file: FileText, eye: Eye, lock: Lock, check: CheckCircle, alert: AlertCircle }

export default function Legal({ current, title, intro, badge, Icon, doc }: { current: string; title: string; intro: string; badge: string; Icon: LucideIcon; doc: { intro: string; sections: Sec[]; contact: string } }) {
  return (
    <Layout current={current}>
      <PageHead title={title} intro={intro} badge={`${badge} · ${updated}`} Icon={Icon} />
      <div className={`${wrap} grid gap-12 py-14 sm:py-20 lg:grid-cols-[16rem_1fr]`}>
        <nav aria-label="On this page" className="hidden lg:block">
          <ul className="sticky top-28 space-y-2 border-l-2 border-navy-100 pl-4 text-sm">
            {doc.sections.map((s, i) => (<li key={s.h}><a href={`#s${i}`} className="text-navy-700 hover:text-leaf-600">{s.h}</a></li>))}
          </ul>
        </nav>
        <div className="max-w-3xl space-y-12">
          <p className="text-lg leading-relaxed text-navy-700">{doc.intro}</p>
          {doc.sections.map((s, i) => {
            const I = s.icon ? ic[s.icon] : null
            return (
              <section key={s.h} id={`s${i}`} className="scroll-mt-28">
                <h2 className="flex items-center gap-3 text-2xl font-bold sm:text-3xl">{I && <I className="shrink-0 text-leaf-600" size={26} aria-hidden />}{s.h}</h2>
                <div className="mt-4 space-y-4 text-navy-700">
                  {s.blocks.map((b, j): ReactNode =>
                    typeof b === "string" ? <p key={j} className="leading-relaxed">{b}</p>
                    : "h3" in b ? <h3 key={j} className="pt-2 text-xl font-semibold text-navy-900">{b.h3}</h3>
                    : <ul key={j} className="list-disc space-y-2 pl-6">{b.ul.map((it) => (<li key={typeof it === "string" ? it : it[0]}>{typeof it === "string" ? it : (<><strong>{it[0]}</strong> {it[1]}</>)}</li>))}</ul>
                  )}
                </div>
              </section>
            )
          })}
          <section className="rounded-3xl border border-navy-100 bg-white p-7">
            <h2 className="flex items-center gap-3 text-2xl font-bold"><Mail className="text-leaf-600" aria-hidden />Contact Us</h2>
            <p className="mt-3 text-navy-700">{doc.contact}</p>
            <p className="mt-3"><strong>Email:</strong> <a className="text-leaf-600 underline" href="mailto:business@thegrowingmedia.com">business@thegrowingmedia.com</a></p>
            <p><strong>Company:</strong> The Growing Media Solutions</p>
          </section>
          <a href="/" className={btnDark}>Back to Home</a>
        </div>
      </div>
    </Layout>
  )
}