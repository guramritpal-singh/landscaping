import { useEffect, useRef, useState } from 'react'
import Footer from './Footer.jsx'
import Header from './Header.jsx'
import Projects from './Projects.jsx'
import QuoteForm from './QuoteForm.jsx'
import useHashRoute from './useHashRoute.js'
import { business, policies } from './business.js'
import { AboutPage, Contact, Home, NotFound, Policy, Services } from './pages.jsx'

export default function App() {
  const path = useHashRoute()
  const [service, setService] = useState('')
  const main = useRef(null)
  const previousPath = useRef(path)

  const routes = {
    '/': ['Landscape Design & Care', <Home onPick={setService} />],
    '/services': ['Services', <Services onPick={setService} />],
    '/projects': ['Projects', <Projects />],
    '/about': ['About', <AboutPage />],
    '/contact': ['Contact', <Contact />],
    '/quote': ['Get a quote', <QuoteForm initialService={service} />],
    ...Object.fromEntries(policies.map((p) => [p.path, [p.title, <Policy {...p} />]])),
  }
  const [title, page] = routes[path] ?? ['Page not found', <NotFound />]

  useEffect(() => {
    document.title = `${business.name} — ${title}`
  }, [title])

  useEffect(() => {
    window.scrollTo(0, 0)
    if (previousPath.current !== path) main.current.focus({ preventScroll: true })
    previousPath.current = path
  }, [path])

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header path={path} />
      <main id="main" tabIndex="-1" ref={main}>
        <section key={path} className="view active">
          {page}
        </section>
      </main>
      <Footer />
    </>
  )
}
