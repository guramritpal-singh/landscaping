import { useEffect, useState } from 'react'

const read = () => window.location.hash.replace(/^#/, '') || '/'

export default function useHashRoute() {
  const [path, setPath] = useState(read)

  useEffect(() => {
    const onChange = () => {
      if (window.location.hash === '#main') return // skip link, not a route
      setPath(read())
    }
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  return path
}
