import { testimonials } from '../data/business.js'

export default function Testimonials() {
  return (
    <div className="section testimonials">
      <h2>What clients say</h2>
      <p className="note">Sample testimonials for layout. Replace with real client feedback, used with permission.</p>
      <div className="grid three">
        {testimonials.map(({ quote, who, job }) => (
          <figure key={job} className="card">
            <blockquote>
              <p>“{quote}”</p>
            </blockquote>
            <figcaption>
              <strong>{who}</strong> · {job}
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  )
}
