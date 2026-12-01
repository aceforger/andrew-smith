import { site } from '../data/site'

export default function Hero() {
  const featuredBook = site.books.find((b) => b.featured) || site.books[0]

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      
      {/* 1. The Background Image (Lowest Layer) */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-40 mix-blend-multiply"
        style={{ backgroundImage: 'url(/images/hero-bg.png)' }}
      ></div>

      {/* 2. Watercolor Background Glows (Middle Layer) */}
      <div className="watercolor-blob bg-rose w-[40vw] h-[40vw] top-10 -left-20 z-0" style={{ animationDelay: '0s' }}></div>
      <div className="watercolor-blob bg-sand w-[35vw] h-[35vw] bottom-20 right-10 z-0" style={{ animationDelay: '-5s' }}></div>
      <div className="watercolor-blob bg-forest w-[30vw] h-[30vw] top-1/2 left-1/3 opacity-20 z-0" style={{ animationDelay: '-10s' }}></div>

      {/* 3. Watercolor Grass at the bottom */}
      <div className="absolute bottom-0 left-0 w-full pointer-events-none z-10">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto min-h-[80px] md:min-h-[150px] object-cover" preserveAspectRatio="none">
          <path d="M0,120 L0,90 C20,80 40,60 60,90 C80,50 100,70 120,95 C140,40 160,60 180,85 C200,30 220,50 240,90 C260,45 280,65 300,95 C320,35 340,55 360,85 C380,25 400,45 420,80 C440,30 460,50 480,90 C500,60 520,80 540,110 C560,40 580,60 600,90 C620,20 640,40 660,85 C680,40 700,60 720,95 C740,30 760,50 780,85 C800,20 820,40 840,90 C860,50 880,70 900,100 C920,30 940,50 960,85 C980,25 1000,45 1020,90 C1040,40 1060,60 1080,95 C1100,35 1120,55 1140,85 C1160,25 1180,45 1200,80 C1220,40 1240,60 1260,95 C1280,50 1300,70 1320,100 C1340,40 1360,60 1380,90 C1400,60 1420,80 1440,90 L1440,120 Z" fill="#2e4a3b" fillOpacity="0.15"/>
          <path d="M0,120 L0,105 C30,90 50,70 80,100 C110,60 140,80 170,105 C200,50 230,70 260,100 C290,55 320,75 350,105 C380,45 410,65 440,100 C470,55 500,75 530,105 C560,60 590,80 620,110 C650,50 680,70 710,100 C740,45 770,65 800,105 C830,55 860,75 890,105 C920,45 950,65 980,100 C1010,50 1040,70 1070,105 C1100,60 1130,80 1160,110 C1190,50 1220,70 1250,100 C1280,45 1310,65 1340,105 C1370,55 1400,75 1440,105 L1440,120 Z" fill="#2e4a3b" fillOpacity="0.3"/>
          <path d="M0,120 L0,110 C40,100 70,85 110,115 C150,80 180,95 220,115 C260,70 290,90 330,115 C370,75 400,95 440,115 C480,80 510,100 550,115 C590,75 620,95 660,115 C700,85 730,105 770,115 C810,80 840,100 880,115 C920,75 950,95 990,115 C1030,85 1060,105 1100,115 C1140,80 1170,100 1210,115 C1250,85 1280,105 1320,115 C1360,85 1390,105 1440,115 L1440,120 Z" fill="#2e4a3b" fillOpacity="0.6"/>
        </svg>
      </div>

      {/* 4. Main Content (Highest Layer) */}
      <div className="max-w-6xl w-full mx-auto px-6 grid md:grid-cols-2 gap-16 items-center relative z-20">
        
        <div className="reveal mt-12 md:mt-0">
          <p className="text-forest font-semibold tracking-[0.2em] uppercase text-sm mb-6 flex items-center gap-4">
            <span className="w-8 h-[2px] bg-rose inline-block"></span>
            Architect & Author
          </p>
          <h1 className="text-5xl md:text-7xl lg:text-[5.5rem] leading-[1.1] mb-8 text-ink">
            Andrew <br/> L. Smith
          </h1>
          <p className="text-xl md:text-2xl italic text-ink-light mb-12 max-w-md leading-relaxed border-l-2 border-rose pl-6">
            "Reflections that are a little fractured, a little distorted — and offer a different way of seeing things."
          </p>
          <a href="#book" className="inline-block border-b-2 border-forest pb-1 text-sm tracking-[0.2em] uppercase font-bold text-forest hover:text-rose hover:border-rose transition-all">
            Discover the Books
          </a>
        </div>

        {/* Floating Book */}
        <div className="reveal flex justify-center md:justify-end relative pb-12 md:pb-20">
           <img 
             src={featuredBook.cover} 
             alt={featuredBook.title} 
             className="book-mockup w-72 md:w-[22rem] lg:w-[26rem] h-auto object-contain rotate-3 relative z-10" 
           />
        </div>

      </div>
    </section>
  )
}