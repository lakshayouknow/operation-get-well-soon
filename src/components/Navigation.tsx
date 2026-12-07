import { useState } from 'react'
import { Heart, Menu, X } from 'lucide-react'

const links = [
  ['Home', 'home'], ['Photo museum', 'photos'], ['The report', 'report'],
  ['Fun zone', 'fun'], ['A little note', 'letter'], ['The surprise', 'surprise'],
] as const

export function Navigation() {
  const [open, setOpen] = useState(false)
  return (
    <header className="site-nav">
      <a className="brand" href="#home" onClick={() => setOpen(false)} aria-label="Operation Get Well Soon home">
        <span className="brand-mark"><Heart size={17} fill="currentColor" /></span>
        <span>Operation <i>get well soon</i></span>
      </a>
      <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}>
        {open ? <X size={21} /> : <Menu size={21} />}
      </button>
      <nav className={open ? 'nav-links nav-links-open' : 'nav-links'} aria-label="Main navigation">
        {links.map(([label, id], index) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}><small>0{index + 1}</small>{label}</a>)}
      </nav>
    </header>
  )
}
