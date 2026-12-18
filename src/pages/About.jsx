import { About as AboutSection, PageHead } from '../components'

const values = [
  ['Right plant, right place', 'We choose for your conditions, which means fewer replacements and less watering.'],
  ['Water goes somewhere', 'Every hard surface we lay has a planned route for rain, ideally into the ground.'],
  ['Clear pricing', 'Itemised quotes, and changes agreed in writing before any extra work starts.'],
]

export default function About() {
  return (
    <>
      <PageHead title="About us">A small team of designers, builders and gardeners who would rather plant for year five than for the photo on day one.</PageHead>
      <AboutSection />
      <div className="section grid three">
        {values.map(([title, text]) => (
          <div key={title}>
            <h3>{title}</h3>
            <p>{text}</p>
          </div>
        ))}
      </div>
    </>
  )
}
