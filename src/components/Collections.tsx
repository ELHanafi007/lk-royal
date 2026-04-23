import Link from "next/link";
import Image from "next/image";

const collections = [
  {
    name: "Signature",
    description: "Our timeless masterpieces",
    image: "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&q=80&w=800",
    href: "/collections/signature"
  },
  {
    name: "Pure Oils",
    description: "Concentrated luxury",
    image: "https://images.unsplash.com/photo-1619994403073-2cec844b8e63?auto=format&fit=crop&q=80&w=800",
    href: "/collections/pure-oils"
  },
  {
    name: "Limited Edition",
    description: "Rare and exclusive",
    image: "https://images.unsplash.com/photo-1563170351-be82bc888bb4?auto=format&fit=crop&q=80&w=800",
    href: "/collections/limited-edition"
  }
];

export default function Collections() {
  return (
    <section id="collections" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-serif tracking-widest uppercase mb-4">The Collections</h2>
          <p className="text-gray-500 font-light max-w-2xl mx-auto">
            Explore our curated selections, each telling a unique story through the art of scent.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {collections.map((collection) => (
            <Link 
              key={collection.name} 
              href={collection.href}
              className="group relative h-[500px] overflow-hidden bg-black"
            >
              <Image
                src={collection.image}
                alt={collection.name}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110 opacity-70 group-hover:opacity-60"
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-8">
                <h3 className="text-2xl font-serif tracking-widest uppercase mb-2">{collection.name}</h3>
                <p className="text-sm font-light tracking-wide uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  {collection.description}
                </p>
                <div className="mt-6 w-12 h-[1px] bg-white transform origin-left transition-transform duration-500 group-hover:scale-x-[2.5]"></div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
