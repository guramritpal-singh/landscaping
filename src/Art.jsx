export function Logo({ fill = '#173a33' }) {
  return (
    <a className="logo" href="#/">
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <circle cx="16" cy="16" r="16" fill={fill} />
        <path d="M9 23C9 13 15 8 24 8c0 10-6 15-15 15z" fill="#e8a15f" />
      </svg>
      <span>
        Fernstone
        <br />
        Gardens
      </span>
    </a>
  )
}

const socials = [
  {
    name: 'Facebook',
    url: 'https://www.facebook.com/',
    icon: <path fill="currentColor" d="M12 1a11 11 0 0 0-1.7 21.900v-7.700H7.600V12h2.700V9.600c0-2.700 1.600-4.200 4-4.200 1.200 0 2.400.2 2.400.2v2.600h-1.300c-1.300 0-1.700.8-1.700 1.700V12h3l-.5 3.200h-2.500v7.700A11 11 0 0 0 12 1z" />,
  },
  {
    name: 'Instagram',
    url: 'https://www.instagram.com/',
    icon: (
      <g fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="2" y="2" width="20" height="20" rx="6" />
        <circle cx="12" cy="12" r="4.5" />
        <circle cx="17.5" cy="6.5" r=".8" />
      </g>
    ),
  },
  {
    name: 'Yelp',
    url: 'https://www.yelp.com/',
    icon: <path stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" d="M10 3.5v5M4.5 11l4 1.5M6 19l3-3.5M14 20l-1-4.5M19 13.5l-4.5 1M17.5 7l-3 3.5" />,
  },
]

export function SocialLinks() {
  return (
    <ul className="social">
      {socials.map(({ name, url, icon }) => (
        <li key={name}>
          <a href={url} target="_blank" rel="noopener noreferrer" aria-label={name}>
            <svg viewBox="0 0 24 24">{icon}</svg>
          </a>
        </li>
      ))}
    </ul>
  )
}
