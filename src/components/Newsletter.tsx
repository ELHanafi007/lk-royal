export default function Newsletter() {
  return (
    <section className="py-24 bg-white border-t border-gray-100">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <span className="text-gold text-xs uppercase tracking-[0.4em] mb-6 block">Join the Circle</span>
        <h2 className="text-3xl md:text-4xl font-serif tracking-tight mb-8">Receive Private Invitations</h2>
        <p className="text-gray-500 font-light mb-12 max-w-xl mx-auto">
          Be the first to experience our limited edition releases and private events. 
          Subscribe to the LK ROYAL newsletter.
        </p>
        
        <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
          <input 
            type="email" 
            placeholder="Your email address" 
            className="flex-1 border border-gray-200 px-6 py-4 focus:outline-none focus:border-black transition-colors font-light italic"
          />
          <button className="bg-black text-white px-8 py-4 text-[11px] uppercase tracking-[0.2em] font-bold hover:bg-gold transition-colors">
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
}
