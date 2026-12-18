import { useState } from 'react'
import { services } from './business.js'

export default function QuoteForm({ initialService }) {
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const submit = (event) => {
    event.preventDefault()
    const form = event.currentTarget
    const invalid = [...form.elements]
      .filter((el) => el.name)
      .filter((el) => {
        const bad = !el.checkValidity() || (el.required && !el.value.trim())
        el.setAttribute('aria-invalid', bad)
        return bad
      })
    setError(invalid.length ? 'Please check the highlighted fields.' : '')
    if (invalid.length) return invalid[0].focus()

    // No backend yet: replace this with a POST to your form service or API.
    const data = new FormData(form)
    setSuccess(`Thanks, ${data.get('name').trim()}. This is a demo, so your ${data.get('service').toLowerCase()} request was not actually sent.`)
  }

  return (
    <>
      <div className="page-head">
        <h1>Get a quote</h1>
        <p>Tell us a little about your space.</p>
      </div>
      <div className="section">
        <form noValidate onSubmit={submit} hidden={Boolean(success)}>
          <label>
            Name <input name="name" autoComplete="name" required />
          </label>
          <label>
            Email <input name="email" type="email" autoComplete="email" required />
          </label>
          <label>
            Service
            <select name="service" defaultValue={initialService} required>
              <option value="">Choose one</option>
              {services.map(({ title }) => (
                <option key={title}>{title}</option>
              ))}
            </select>
          </label>
          <label>
            Approximate size (m²) <input name="size" type="number" min="1" inputMode="numeric" />
          </label>
          <label className="wide">
            About your garden <textarea name="details" rows="4" />
          </label>
          <p className="error wide" role="alert">
            {error}
          </p>
          <button className="btn" type="submit">
            Send request
          </button>
        </form>
        <p className="success" role="status">
          {success}
        </p>
      </div>
    </>
  )
}
