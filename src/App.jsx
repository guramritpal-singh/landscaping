import { useEffect, useRef, useState } from 'react'
import { ChatWidget, Footer, Header } from './components'
import { business, policies } from './data/business.js'
import useHashRoute from './hooks/useHashRoute.js'
import { About, Contact, Home, NotFound, Policy, Projects, Quote, Services } from './pages'

export default function App() {
  const path = useHashRoute()
  const [service, setService] = useState('')
  const main = useRef(null)
  const previousPath = useRef(path)

  const routes = {
    '/': ['Landscape Design & Care', <Home onPickService={setService} />],
    '/services': ['Services', <Services onPickService={setService} />],
    '/projects': ['Projects', <Projects />],
    '/about': ['About', <About />],
    '/contact': ['Contact', <Contact />],
    '/quote': ['Get a quote', <Quote initialService={service} />],
    ...Object.fromEntries(policies.map((policy) => [policy.path, [policy.title, <Policy {...policy} />]])),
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
      <ChatWidget />
    </>
  )
}
