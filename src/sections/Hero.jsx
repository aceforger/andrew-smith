import { site } from '../data/site'

function scrollToId(e, id) {
  e.preventDefault()
  const el = document.getElementById(id)
  if (!el) return
  const headerHeight = document.querySelector('header')?.offsetHeight || 80
  const y = el.getBoundingClientRect().top + window.scrollY - headerHeight
  window.scrollTo({ top: y, behavior: 'smooth' })
}

export default function Hero() {
  // Find the featured book dynamically from the array
  const featuredBook = site.books.find((b) => b.featured) || site.books[0]

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      
      {/* Decorative background lines */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[1px] h-full bg-ink" />
        <div className="absolute top-0 right-1/4 w-[1px] h-full bg-ink" />
      </div>

      <div className="max-w-6xl w-full mx-auto px-6 grid md:grid-cols-2 gap-16 items-center relative z-10">
        
        <div className="reveal mt-12 md:mt-0">
          <p className="text-rust font-semibold tracking-[0.2em] uppercase text-sm mb-6 flex items-center gap-4">
            <span className="w-8 h-[1px] bg-rust inline-block"></span>
            Architect & Author
          </p>
          <h1 className="text-4xl md:text-7xl lg:text-[5rem] leading-[1.1] mb-8">
            Andrew <br/> L. Smith
          </h1>
          <p className="text-xl md:text-2xl italic text-ink-light mb-12 max-w-md leading-relaxed">
            "Reflections that are a little fractured, a little distorted — and offer a different way of seeing things."
          </p>
          
          {/* Updated CTA Button */}
          <a 
            href="#books" 
            onClick={(e) => scrollToId(e, 'books')}
            className="inline-block border-b-2 border-ink pb-1 text-sm tracking-[0.2em] uppercase font-bold hover:text-rust hover:border-rust transition-all"
          >
            Discover the Books
          </a>
        </div>

        <div className="reveal flex justify-center md:justify-end relative">
           <img 
             src={featuredBook.cover} 
             alt={featuredBook.title} 
             className="book-mockup w-72 md:w-[22rem] lg:w-[26rem] h-auto object-contain rotate-2 hover:rotate-0 transition-transform duration-700" 
           />
        </div>

      </div>
    </section>
  )
}