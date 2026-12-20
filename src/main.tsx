import { useEffect, useState } from "react"
import { createRoot } from "react-dom/client"
import "./index.css"
import Home from "./pages/Home"
import About from "./pages/About"
import Services from "./pages/Services"
import Portfolio from "./pages/Portfolio"
import CaseStudies from "./pages/CaseStudies"
import Careers from "./pages/Careers"
import Contact from "./pages/Contact"
import Privacy from "./pages/Privacy"
import Terms from "./pages/Terms"

const routes: Record<string, () => JSX.Element> = {
  "/": Home, "/about": About, "/services": Services, "/portfolio": Portfolio,
  "/case-studies": CaseStudies, "/careers": Careers, "/contact": Contact, "/privacy": Privacy, "/terms": Terms,
}

function normalizePath(path: string) {
  return path.replace(/\/$/, "") || "/"
}

function App() {
  const [path, setPath] = useState(normalizePath(window.location.pathname))

  useEffect(() => {
    const pop = () => setPath(normalizePath(window.location.pathname))
    const click = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      const target = (event.target as HTMLElement).closest("a")
      if (!target) return
      const href = target.getAttribute("href")
      if (!href || !href.startsWith("/") || target.target === "_blank") return
      event.preventDefault()

      const url = new URL(href, window.location.origin)
      const nextPath = normalizePath(url.pathname)
      const commit = () => {
        setPath(nextPath)
        window.history.pushState({}, "", `${url.pathname}${url.search}${url.hash}`)
        requestAnimationFrame(() => {
          if (url.hash) document.getElementById(url.hash.slice(1))?.scrollIntoView({ behavior: "smooth", block: "start" })
          else window.scrollTo({ top: 0, behavior: "smooth" })
        })
      }
      if ("startViewTransition" in document) (document as Document & { startViewTransition: (callback: () => void) => void }).startViewTransition(commit)
      else commit()
    }
    window.addEventListener("popstate", pop)
    document.addEventListener("click", click)
    return () => {
      window.removeEventListener("popstate", pop)
      document.removeEventListener("click", click)
    }
  }, [])

  useEffect(() => {
    if (window.location.hash) requestAnimationFrame(() => document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ behavior: "smooth" }))
  }, [path])

  const Page = routes[path] ?? Home
  return (
    <div key={path} className="route-enter">
      <Page />
    </div>
  )
}

createRoot(document.getElementById("root")!).render(<App />)