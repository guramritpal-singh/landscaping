import { PageHead } from '../components'

export default function Policy({ title, covers }) {
  return (
    <>
      <PageHead title={title} small>
        Placeholder page. Before launch, replace this with your own text covering {covers}.
      </PageHead>
      <div className="section" />
    </>
  )
}
