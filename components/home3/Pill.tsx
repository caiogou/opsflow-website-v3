'use client'

import { useEffect, useState } from 'react'
import { CALENDLY } from '@/lib/booking'

const LINKS = [
  { label: 'Where we help', href: '/en/services' },
  { label: 'Leaving SAP APO', href: '/en/leaving-sap-apo' },
  { label: 'How it works', href: '/en/how-we-work' },
  { label: 'The network', href: '/en/network' },
  { label: 'About', href: '/en/about' },
  { label: 'Insights', href: '/en/insights' },
]

/** Bottom pill of the home: names the section in view, books the free session, opens the menu. */
export function Pill() {
  const [open, setOpen] = useState(false)
  const [now, setNow] = useState('Home')

  useEffect(() => {
    const secs = Array.from(document.querySelectorAll<HTMLElement>('.hv3 section[data-name]'))
    const upd = () => {
      const y = window.innerHeight * 0.45
      let name = 'Home'
      secs.forEach((s) => { if (s.getBoundingClientRect().top <= y) name = s.dataset.name || name })
      setNow(name)
    }
    upd()
    window.addEventListener('scroll', upd, { passive: true })
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    document.addEventListener('keydown', onKey)
    return () => { window.removeEventListener('scroll', upd); document.removeEventListener('keydown', onKey) }
  }, [])

  return (
    <div className="pill">
      {open && (
        <div className="panel" id="pill-menu">
          <small>MENU</small>
          {LINKS.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
        </div>
      )}
      <div className="bar">
        <span className="now">{now}</span>
        <a className="talk" href={CALENDLY} target="_blank" rel="noopener">Free session</a>
        <button type="button" aria-expanded={open} aria-controls="pill-menu" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen((o) => !o)}>{open ? '×' : '≡'}</button>
      </div>
    </div>
  )
}
