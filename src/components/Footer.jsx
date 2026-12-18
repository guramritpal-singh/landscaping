import Logo from './Logo.jsx'
import SocialLinks from './SocialLinks.jsx'
import { business, links, policies } from '../data/business.js'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <h2>Get in touch with Fernstone</h2>
        <div>
          <address>
            {business.street}
            <br />
            {business.city}
          </address>
          <p>
            Email: <a href={`mailto:${business.email}`}>{business.email}</a>
            <br />
            Tel: <a href={`tel:${business.tel}`}>{business.phone}</a>
          </p>
        </div>
        <SocialLinks />
        <Logo fill="#f4ede0" />
        <nav aria-label="Footer">
          {links.map((link) => (
            <a key={link.path} href={`#${link.path}`}>
              {link.path === '/contact' ? 'Contact us' : link.title}
            </a>
          ))}
        </nav>
        <nav aria-label="Policies">
          {policies.map((policy) => (
            <a key={policy.path} href={`#${policy.path}`}>
              {policy.title}
            </a>
          ))}
        </nav>
      </div>
      <p className="demo">Demonstration site. Business details are fictional.</p>
    </footer>
  )
}
