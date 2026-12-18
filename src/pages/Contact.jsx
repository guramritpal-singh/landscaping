import { PageHead } from '../components'
import { business } from '../data/business.js'

export default function Contact() {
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
