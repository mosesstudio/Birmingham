import { useEffect } from 'react'

function meta(name: string, content: string, attr: 'name' | 'property' = 'name') {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${name}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, name)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

export default function Seo({ title, desc }: { title: string; desc: string }) {
  useEffect(() => {
    document.title = title
    meta('description', desc)
    meta('og:title', title, 'property')
    meta('og:description', desc, 'property')
  }, [title, desc])
  return null
}
