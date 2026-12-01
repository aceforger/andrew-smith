import { site } from '../data/site'

export default function Books() {
  const featuredBook = site.books.find(b => b.featured) || site.books[0]
  const otherBooks = site.books.filter(b => b.id !== featuredBook.id)

  return (
    <section id="book" className="py-24 md:py-32 bg-parchment-dark border-y border-border">
      <div className="max-w-5xl mx-auto px-6">
        
        {/* FEATURED BOOK (Manna for the Journey) */}
        <div className="text-center mb-16 reveal">
          <span className="text-rust text-sm tracking-[0.3em] uppercase font-bold block mb-4">Featured Book</span>
          <h2 className="text-4xl md:text-5xl">{featuredBook.title}</h2>
        </div>

        <div className="bg-parchment p-8 md:p-16 shadow-xl border border-border/50 relative reveal mb-24">
          <div className="absolute -top-8 -left-4 text-8xl text-border font-display leading-none">“</div>
          
          <div className="flex flex-col md:flex-row gap-12 items-start relative z-10">
            {/* Featured Cover */}
            <div className="w-48 md:w-64 shrink-0 mx-auto md:mx-0">
              <img 
                src={featuredBook.cover} 
                alt={featuredBook.title} 
                className="w-full h-auto object-contain shadow-2xl border border-border/20 rotate-2 hover:rotate-0 transition-transform duration-500" 
              />
            </div>
            
            {/* Featured Text (Drop-Cap Style) */}
            <div className="flex-1">
              <p className="text-xl md:text-2xl leading-loose text-ink-light">
                <span className="float-left text-6xl md:text-8xl font-display text-rust mr-4 mt-2 leading-[0.8]">
                  {featuredBook.blurb.charAt(0)}
                </span>
                {featuredBook.blurb.slice(1)}
              </p>
              
              <div className="flex flex-wrap items-center gap-4 text-sm tracking-wider uppercase font-bold text-ink-light mt-8 mb-8 pb-8 border-b border-border/50">
                <p>Published {featuredBook.year}</p>
                {featuredBook.pages && (
                  <>
                    <span className="w-1 h-1 rounded-full bg-rust"></span>
                    <p>{featuredBook.pages} pages</p>
                  </>
                )}
              </div>
              
              {/* Buy Buttons for Featured Book (Loops through array) */}
              {featuredBook.buyLinks && featuredBook.buyLinks.length > 0 && (
                <div className="flex flex-wrap gap-4">
                  {featuredBook.buyLinks.map((link, index) => (
                    <a 
                      key={index}
                      href={link.url} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="inline-block bg-ink text-parchment px-8 py-3 text-sm tracking-widest uppercase hover:bg-rust transition-colors"
                    >
                      Buy on {link.name}
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* OTHER BOOKS GRID */}
        {otherBooks.length > 0 && (
          <div className="reveal">
            <h3 className="text-3xl font-display text-center mb-12 border-t border-border/50 pt-16">More from Andrew L. Smith</h3>
            
            <div className="grid sm:grid-cols-2 gap-10">
              {otherBooks.map((book) => (
                <div key={book.id} className="bg-parchment border border-border p-8 flex flex-col items-center text-center hover:shadow-lg transition-shadow duration-300 group">
                  <div className="w-40 h-auto mb-6 shadow-md group-hover:shadow-xl transition-shadow duration-300">
                    <img src={book.cover} alt={book.title} className="w-full h-auto object-contain" />
                  </div>
                  <p className="text-rust text-xs tracking-widest uppercase font-bold mb-2">{book.year}</p>
                  <h4 className="text-2xl mb-4">{book.title}</h4>
                  <p className="text-sm text-ink-light leading-relaxed mb-6 line-clamp-3">
                    {book.blurb}
                  </p>
                  
                  {/* Buy Buttons for "Other Books" (Loops through array) */}
                  {book.buyLinks && book.buyLinks.length > 0 && (
                    <div className="mt-auto flex flex-wrap justify-center gap-3">
                      {book.buyLinks.map((link, index) => (
                        <a 
                          key={index}
                          href={link.url} 
                          target="_blank" 
                          rel="noopener noreferrer" 
                          className="border-b border-ink pb-1 text-xs tracking-widest uppercase font-bold hover:text-rust hover:border-rust transition-colors"
                        >
                          Buy on {link.name}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </section>
  )
}