import { PageHead, ServiceGrid } from '../components'

export default function Services({ onPickService }) {
  return (
    <>
      <PageHead title="Services">Take one on its own, or have us carry a garden from drawing to upkeep.</PageHead>
      <div className="section">
        <ServiceGrid onPick={onPickService} />
      </div>
    </>
  )
}
