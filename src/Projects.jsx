import { useState } from 'react'
import { projects } from './business.js'

const filters = ['all', 'design', 'build', 'care']

export default function Projects() {
  const [filter, setFilter] = useState('all')

  return (
    <>
      <div className="page-head">
        <h1>Projects</h1>
        <p>Sample concepts showing the kinds of gardens we design.</p>
      </div>
      <div className="section">
        <div className="filters" role="group" aria-label="Filter projects">
          {filters.map((name) => (
            <button key={name} aria-pressed={filter === name} onClick={() => setFilter(name)}>
              {name[0].toUpperCase() + name.slice(1)}
            </button>
          ))}
        </div>
        <div className="grid cards">
          {projects
            .filter((project) => filter === 'all' || project.type === filter)
            .map(({ title, text, colors: [base, accent] }) => (
              <article key={title} className="card">
                <div
                  className="swatch"
                  style={{
                    background: `radial-gradient(circle at 75% 30%, ${accent} 0 14%, transparent 15%), radial-gradient(ellipse at 20% 110%, ${accent} 0 35%, transparent 36%), ${base}`,
                  }}
                />
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
        </div>
      </div>
    </>
  )
}
