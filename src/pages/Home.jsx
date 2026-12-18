import { About, ServiceGrid, Testimonials } from '../components'

const steps = [
  ['Visit', 'We walk the site with you and measure levels, light and drainage.'],
  ['Design', 'You get a scaled plan, a planting list and an itemised price.'],
  ['Build', 'One crew lead stays with your garden from first cut to last plant.'],
  ['Care', 'Seasonal visits keep it healthy while it establishes.'],
]

export default function Home({ onPickService }) {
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
        <ServiceGrid onPick={onPickService} />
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
