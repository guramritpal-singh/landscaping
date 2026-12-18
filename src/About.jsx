export default function About({ showLink = false }) {
  return (
    <div className="section about">
      <div>
        <h2>Rooted in good gardening</h2>
        <p>We are a small team of designers, builders and gardeners. We plan for how a garden will look in year five, not only on the day we finish.</p>
        <p>One crew lead stays with your project from the first visit through to aftercare.</p>
        {showLink && (
          <a className="text-link" href="#/about">
            More about us →
          </a>
        )}
      </div>
      <div className="about-images">
        <img src="/images/about-planting.webp" width="700" height="692" alt="Dense leafy planting beneath a mature tree" loading="lazy" />
        <img src="/images/about-path.webp" width="700" height="592" alt="Gravel path and raised beds beside a greenhouse" loading="lazy" />
      </div>
    </div>
  )
}
