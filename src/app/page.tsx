import Hero from "@/components/Hero";
import ProductGrid from "@/components/ProductGrid";
import Collections from "@/components/Collections";
import Newsletter from "@/components/Newsletter";

export default function Home() {
  return (
    <>
      <Hero />
      <Collections />
      <ProductGrid />
      
      {/* Featured Section / Brand Quote */}
      <section className="bg-luxury-black text-white py-32 text-center px-4">
        <div className="max-w-3xl mx-auto">
          <span className="text-gold text-xs uppercase tracking-[0.4em] mb-8 block">Our Philosophy</span>
          <p className="text-2xl md:text-4xl font-serif leading-relaxed italic mb-12">
            "A fragrance is more than a scent; it is a signature of your spirit, a memory waiting to be made."
          </p>
          <div className="w-12 h-[1px] bg-gold mx-auto" />
        </div>
      </section>

      <Newsletter />
    </>
  );
}
