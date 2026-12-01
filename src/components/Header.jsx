import { useEffect, useState } from 'react'
import { site } from '../data/site'

function scrollToId(e, id) {
  e.preventDefault()
  const el = document.getElementById(id)
  if (!el) return
  const headerHeight = document.querySelector('header')?.offsetHeight || 80
  const y = el.getBoundingClientRect().top + window.scrollY - headerHeight
  window.scrollTo({ top: y, behavior: 'smooth' })
}

// Inline Logo Component matching the Favicon
function Logo() {
  return (
    <svg viewBox="0 0 64 64" className="w-10 h-10 shrink-0 transition-transform duration-300 group-hover:scale-105" aria-hidden="true">
      <rect width="64" height="64" rx="8" fill="#fdfaf1" />
      <rect x="4" y="4" width="56" height="56" rx="4" fill="none" stroke="#995b47" strokeWidth="2" />
      <rect x="8" y="8" width="48" height="48" rx="2" fill="none" stroke="#e6dac1" strokeWidth="1" />
      <text x="32" y="40" fontFamily="Georgia, serif" fontSize="26" fontWeight="bold" fill="#2c1e16" textAnchor="middle" letterSpacing="1">AS</text>
      <polygon points="32,48 35,51 32,54 29,51" fill="#995b47" />
    </svg>
  )
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-500 border-b border-border/50 ${
      scrolled ? 'bg-parchment/95 backdrop-blur-md py-2 shadow-sm' : 'bg-parchment/80 backdrop-blur-sm py-4'
    }`}>
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        
        {/* Logo + Name */}
        <a 
          href="#home" 
          onClick={(e) => scrollToId(e, 'home')}
          className="flex items-center gap-3 group"
        >
          <Logo />
          <span className="flex flex-col">
            <span className="font-display text-xl md:text-2xl tracking-widest uppercase text-ink group-hover:text-rust transition-colors leading-none">
              {site.name}
            </span>
            <span className="text-[10px] tracking-[0.2em] uppercase text-ink-light font-bold mt-1">
              Architect & Author
            </span>
          </span>
        </a>
        
        {/* Navigation Links with Animated Underline */}
        <nav className="flex gap-6 md:gap-8 items-center">
          {[
            { label: 'Home', id: 'home' },
            { label: 'The Book', id: 'book' },
            { label: 'Biography', id: 'about' },
            { label: 'Contact', id: 'contact' }
          ].map((item) => (
            <a 
              key={item.id}
              href={`#${item.id}`} 
              onClick={(e) => scrollToId(e, item.id)}
              className="relative text-xs md:text-sm tracking-widest uppercase font-semibold text-ink hover:text-rust transition-colors py-2 group"
            >
              {item.label}
              {/* Animated underline */}
              <span className="absolute left-0 bottom-0 w-full h-[1px] bg-rust scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
            </a>
          ))}
        </nav>

      </div>
    </header>
  )
}