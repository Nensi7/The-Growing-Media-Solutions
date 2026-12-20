import type React from "react"
import { useState } from "react"
import { Mail, Phone, MapPin, Send, Loader, CheckCircle, AlertCircle } from "lucide-react"
import Layout from "../components/Layout"
import { PageHead } from "../components/ui"

const field =
  "w-full rounded-xl border border-navy-100 bg-white px-4 py-3 text-navy-900 placeholder:text-navy-700/50 transition focus:border-leaf-500 focus:outline-none focus:ring-2 focus:ring-leaf-500/40"

const faqs = [
  { q: "Why choose a startup agency over an established one?", a: "You get direct access to the founders, personalized service, full attention to your project, and a team genuinely invested in your success. Plus, startup pricing with enterprise-level expertise." },
  { q: "What's your typical project timeline?", a: "Timeline varies by scope. Website development typically takes 4-8 weeks, SEO strategies show results in 2-3 months, and social campaigns can start producing results within 4-6 weeks." },
  { q: "Do you offer ongoing support after project completion?", a: "Absolutely. We provide maintenance and support packages, and many clients opt for our retainer programs for continuous optimization and growth." },
  { q: "How do you measure success?", a: "We establish clear KPIs before starting any project and track metrics like organic traffic, conversion rates, engagement, rankings, and ROI through detailed monthly reports." },
]

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", service: "", message: "" })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setFormData({ ...formData, [e.target.name]: e.target.value })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError(null)
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: import.meta.env.VITE_WEB3FORMS_KEY,
          subject: `New Contact from ${formData.name} — ${formData.service}`,
          ...formData,
          phone: formData.phone || "Not provided",
        }),
      })
      const result = (await response.json()) as { success: boolean; message?: string }
      if (!result.success) throw new Error(result.message ?? "Submission failed")
      setIsSubmitted(true)
      setFormData({ name: "", email: "", phone: "", service: "", message: "" })
      setTimeout(() => setIsSubmitted(false), 5000)
    } catch (err) {
      console.error("Web3Forms error:", err)
      setError("The message did not go through. Try again, or email business@thegrowingmedia.com.")
    } finally {
      setIsSubmitting(false)
    }
  }

  const details = [
    { Icon: Mail, label: "Email", value: "business@thegrowingmedia.com", href: "mailto:business@thegrowingmedia.com" },
    { Icon: Phone, label: "Phone", value: "+91 7043682628", href: "tel:+917043682628" },
    { Icon: MapPin, label: "Location", value: "India" },
  ]

  return (
    <Layout current="/contact">
      <PageHead title="Let's Work Together" badge="Contact us" Icon={Mail} intro="Ready to grow? We're excited to connect with ambitious businesses. Get in touch and let's discuss how we can help you succeed." />
      <section className="mx-auto grid max-w-7xl gap-0 px-6 py-16 lg:grid-cols-[5fr_7fr] lg:py-24">
        <div className="rounded-t-3xl bg-navy-900 p-7 text-white sm:p-10 lg:rounded-l-3xl lg:rounded-tr-none lg:p-14">
          <h2 className="text-[2rem] font-extrabold leading-tight sm:text-4xl">Get in Touch</h2>
          <p className="mt-5 max-w-md text-lg text-navy-100">We personally review every inquiry and respond quickly. As a startup, we take pride in our direct communication and attention to detail.</p>
          <dl className="mt-12 space-y-7">
            {details.map(({ Icon, label, value, href }) => (
              <div key={label} className="flex items-center gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-leaf-500 text-navy-950">
                  <Icon size={22} aria-hidden />
                </span>
                <div>
                  <dt className="text-sm text-navy-100">{label}</dt>
                  <dd className="break-all font-semibold sm:break-normal">
                    {href ? <a href={href} className="hover:text-leaf-500">{value}</a> : value}
                  </dd>
                </div>
              </div>
            ))}
          </dl>
          <div className="mt-10 rounded-2xl border border-white/15 bg-white/5 p-5"><p className="font-semibold text-leaf-500">Personal Response</p><p className="mt-2 text-sm text-navy-100">Our team will personally respond to your inquiry within 24 hours. We're dedicated to getting to know your business.</p></div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 rounded-b-3xl border border-navy-100 bg-white p-6 sm:p-8 lg:rounded-r-3xl lg:rounded-bl-none lg:p-12">
          <div>
            <label htmlFor="name" className="mb-2 block text-sm font-semibold">Full name</label>
            <input id="name" name="name" value={formData.name} onChange={handleChange} required autoComplete="name" className={field} placeholder="Your name" />
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-semibold">Email</label>
              <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required autoComplete="email" className={field} placeholder="you@company.com" />
            </div>
            <div>
              <label htmlFor="phone" className="mb-2 block text-sm font-semibold">Phone (optional)</label>
              <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} autoComplete="tel" className={field} placeholder="+91" />
            </div>
          </div>
          <div>
            <label htmlFor="service" className="mb-2 block text-sm font-semibold">Service you need</label>
            <select id="service" name="service" value={formData.service} onChange={handleChange} required className={field}>
              <option value="">Select a service</option>
              <option value="web-dev">Website development</option>
              <option value="seo">SEO optimization</option>
              <option value="social">Social media marketing</option>
              <option value="personal-branding">Personal branding</option>
              <option value="multiple">More than one</option>
            </select>
          </div>
          <div>
            <label htmlFor="message" className="mb-2 block text-sm font-semibold">Project details</label>
            <textarea id="message" name="message" value={formData.message} onChange={handleChange} required rows={5} className={`${field} resize-none`} placeholder="What you do, what you want to change, and when you'd like to start." />
          </div>
          <button type="submit" disabled={isSubmitting} className="flex w-full items-center justify-center gap-2 rounded-full bg-leaf-500 py-4 font-semibold text-navy-950 transition hover:bg-leaf-600 hover:text-white disabled:opacity-70">
            {isSubmitting ? (<><Loader size={20} className="animate-spin" aria-hidden />Sending</>) : (<><Send size={20} aria-hidden />Send message</>)}
          </button>
          <div aria-live="polite">
            {isSubmitted && (
              <div className="flex items-center gap-3 rounded-xl border border-leaf-500 bg-leaf-100 p-4">
                <CheckCircle className="text-leaf-600" size={20} aria-hidden />
                <p className="text-sm"><strong>Message sent.</strong> We'll reply within 24 hours.</p>
              </div>
            )}
            {error && (
              <div className="flex items-start gap-3 rounded-xl border border-red-300 bg-red-50 p-4">
                <AlertCircle className="mt-0.5 shrink-0 text-red-600" size={20} aria-hidden />
                <p className="text-sm text-red-900">{error}</p>
              </div>
            )}
          </div>
        </form>
      </section>

      <section className="mx-auto max-w-3xl px-6 pb-24">
        <h2 className="mb-8 text-3xl font-bold">Frequently Asked Questions</h2>
        <div className="divide-y divide-navy-100 border-y border-navy-100">
          {faqs.map((f) => (
            <details key={f.q} className="group py-5">
              <summary className="flex cursor-pointer items-center justify-between text-lg font-semibold">
                {f.q}
                <span className="text-leaf-600 transition group-open:rotate-45" aria-hidden>+</span>
              </summary>
              <p className="mt-3 max-w-prose leading-relaxed text-navy-700">{f.a}</p>
            </details>
          ))}
        </div>
      </section>
    </Layout>
  )
}