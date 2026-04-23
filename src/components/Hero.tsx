export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      <div className="max-w-screen-xl mx-auto px-6 lg:px-12">
        <div className="flex flex-col items-center text-center">
          <div className="mb-6">
            <span className="text-[11px] uppercase tracking-[0.4em] font-bold text-[#D4AF37]">
              New Collection 2024
            </span>
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif leading-[1.1] mb-8 max-w-4xl text-balance">
            Majestic Scents by <br />
            <span className="italic font-light">LK ROYAL.</span>
          </h1>
          
          <p className="text-gray-500 text-lg md:text-xl max-w-2xl mb-12 font-light leading-relaxed">
            Experience the fusion of rare botanicals and master craftsmanship. 
            Discover a signature fragrance that lingers long after you've left.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-5 w-full sm:w-auto">
            <button className="bg-black text-white px-12 py-5 text-[11px] uppercase tracking-[0.2em] font-bold hover:bg-[#D4AF37] transition-all duration-300">
              Shop Fragrances
            </button>
            <button className="border border-black px-12 py-5 text-[11px] uppercase tracking-[0.2em] font-bold hover:bg-black hover:text-white transition-all duration-300">
              Our Story
            </button>
          </div>
        </div>
      </div>

      {/* Subtle background detail */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 opacity-[0.03] pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#D4AF37] rounded-full blur-[120px]" />
      </div>
    </section>
  );
}
