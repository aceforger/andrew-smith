import { site } from '../data/site'

export default function Footer() {
  return (
    <footer className="bg-parchment-dark border-t border-border py-10 text-center text-ink-light">
      <p className="font-display text-lg mb-2 text-ink">{site.name}</p>
      <a href={`mailto:${site.email}`} className="text-sm font-semibold hover:text-rust transition-colors">
        {site.email}
      </a>
      <p className="text-xs mt-4 opacity-70">
        © {new Date().getFullYear()} {site.name}. All rights reserved.
      </p>
    </footer>
  )
}