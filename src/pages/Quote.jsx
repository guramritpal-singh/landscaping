import { PageHead, QuoteForm } from '../components'

export default function Quote({ initialService }) {
  return (
    <>
      <PageHead title="Get a quote">Tell us a little about your space.</PageHead>
      <div className="section">
        <QuoteForm initialService={initialService} />
      </div>
    </>
  )
}
