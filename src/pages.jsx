import About from './About.jsx'
import ServiceGrid from './ServiceGrid.jsx'
import Testimonials from './Testimonials.jsx'
import { business } from './business.js'

const steps = [
  ['Visit', 'We walk the site with you and measure levels, light and drainage.'],
  ['Design', 'You get a scaled plan, a planting list and an itemised price.'],
  ['Build', 'One crew lead stays with your garden from first cut to last plant.'],
  ['Care', 'Seasonal visits keep it healthy while it establishes.'],
]

function PageHead({ title, children, small }) {
  return (
    <div className="page-head">
      <h1 className={small ? 'small' : undefined}>{title}</h1>
      <p>{children}</p>
    </div>
  )
}

export function Home({ onPick }) {
  return (
    <>
      <div className="hero">
        <h1>
          Gardens built
          <br />
          to grow
          <br />
          into place
        </h1>
        <div className="hero-side">
          <p>We design, build and look after outdoor spaces that suit your soil, your weather and the way you actually live.</p>
          <a className="btn" href="#/quote">
            Start your project
          </a>
        </div>
      </div>
      <img className="scene" src="/images/hero-greenhouse.webp" width="1823" height="692" alt="Gravel path between planted beds and glass greenhouses in warm evening light" />
      <div className="section">
        <h2>What we do</h2>
        <ServiceGrid onPick={onPick} />
      </div>
      <div className="section band">
        <h2>How a project runs</h2>
        <ol className="grid steps">
          {steps.map(([title, text]) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </div>
      <About showLink />
      <Testimonials />
    </>
  )
}

export function Services({ onPick }) {
  return (
    <>
      <PageHead title="Services">Take one on its own, or have us carry a garden from drawing to upkeep.</PageHead>
      <div className="section">
        <ServiceGrid onPick={onPick} />
      </div>
    </>
  )
}

export function AboutPage() {
  return (
    <>
      <PageHead title="About us">A small team of designers, builders and gardeners who would rather plant for year five than for the photo on day one.</PageHead>
      <About />
      <div className="section grid three">
        <div>
          <h3>Right plant, right place</h3>
          <p>We choose for your conditions, which means fewer replacements and less watering.</p>
        </div>
        <div>
          <h3>Water goes somewhere</h3>
          <p>Every hard surface we lay has a planned route for rain, ideally into the ground.</p>
        </div>
        <div>
          <h3>Clear pricing</h3>
          <p>Itemised quotes, and changes agreed in writing before any extra work starts.</p>
        </div>
      </div>
    </>
  )
}

export function Contact() {
  return (
    <>
      <PageHead title="Contact us">Questions are welcome, even if you are not ready for a quote.</PageHead>
      <div className="section grid three">
        <div>
          <h3>Phone</h3>
          <p>{business.phone}</p>
        </div>
        <div>
          <h3>Email</h3>
          <p>{business.email}</p>
        </div>
        <div>
          <h3>Hours</h3>
          <p>{business.hours}</p>
        </div>
      </div>
    </>
  )
}

export function Policy({ title, covers }) {
  return (
    <>
      <PageHead title={title} small>
        Placeholder page. Before launch, replace this with your own text covering {covers}.
      </PageHead>
      <div className="section" />
    </>
  )
}

export function NotFound() {
  return (
    <div className="page-head">
      <h1>Nothing planted here</h1>
      <p>
        <a className="text-link" href="#/">
          Back to home →
        </a>
      </p>
    </div>
  )
}
