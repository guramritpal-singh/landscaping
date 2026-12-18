export default function Logo({ fill = '#173a33' }) {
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
