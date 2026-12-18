import { services } from '../data/business.js'

export default function ServiceGrid({ onPick }) {
  return (
    <div className="grid cards">
      {services.map(({ title, text, image }) => (
        <article key={title} className="card service">
          <h3>{title}</h3>
          <p>{text}</p>
          <div className="service-foot">
            <a className="text-link" href="#/quote" onClick={() => onPick(title)}>
              Ask about this →
            </a>
            <img src={`images/service-${image}.webp`} width="156" height="77" alt="" loading="lazy" />
          </div>
        </article>
      ))}
    </div>
  )
}
