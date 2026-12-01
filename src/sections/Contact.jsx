import { site } from '../data/site'

export default function Contact() {
  return (
    <section id="contact" className="bg-forest py-24 md:py-32 relative overflow-hidden">
      
      {/* Decorative background texture */}
      <div className="absolute inset-0 opacity-[0.05] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#fdfaf1 1px, transparent 1px)', backgroundSize: '32px 32px' }}></div>

      <div className="max-w-4xl mx-auto px-6 relative z-10 reveal">
        
        {/* The "Letterpress" Card */}
        <div className="border border-parchment/20 bg-forest p-8 md:p-16 relative">
          
          {/* Decorative Corner Accents */}
          <div className="absolute top-4 left-4 w-6 h-6 border-t border-l border-rose"></div>
          <div className="absolute top-4 right-4 w-6 h-6 border-t border-r border-rose"></div>
          <div className="absolute bottom-4 left-4 w-6 h-6 border-b border-l border-rose"></div>
          <div className="absolute bottom-4 right-4 w-6 h-6 border-b border-r border-rose"></div>

          <div className="text-center max-w-2xl mx-auto">
            <p className="font-display text-rose tracking-[0.3em] uppercase text-sm mb-6">
              Get in Touch
            </p>
            <h2 className="text-4xl md:text-5xl text-parchment mb-8 font-normal tracking-wide">
              Correspondence
            </h2>
            
            <div className="w-12 h-[1px] bg-parchment/30 mx-auto mb-8"></div>

            <p className="text-lg md:text-xl text-parchment/70 mb-12 font-serif leading-relaxed">
              Andrew welcomes questions, reflections, and correspondence from readers. 
              Reach out to start a conversation.
            </p>
            
            <a 
              href={`mailto:${site.email}`} 
              className="group inline-flex items-center gap-3 border border-parchment/40 bg-transparent px-8 py-4 text-sm tracking-widest uppercase text-parchment hover:bg-parchment hover:text-forest transition-all duration-300"
            >
              <span>{site.email}</span>
              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </a>

            <p className="mt-12 text-sm italic text-parchment/50 font-serif">
              "Grace and peace to you."
            </p>
          </div>

        </div>
      </div>
    </section>
  )
}