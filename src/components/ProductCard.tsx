import Image from "next/image";
import Link from "next/link";
import { Product } from "@/types/product";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="flex flex-col">
      <Link href={`/product/${product.id}`} className="group block mb-6 overflow-hidden bg-white">
        <div className="relative aspect-[4/5] w-full">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-500" />
        </div>
      </Link>
      
      <div className="text-center px-2">
        <p className="text-[10px] uppercase tracking-[0.2em] text-gray-400 mb-2 font-bold">
          {product.brand}
        </p>
        <Link href={`/product/${product.id}`}>
          <h3 className="text-lg font-serif mb-2 hover:text-[#D4AF37] transition-colors line-clamp-1">
            {product.name}
          </h3>
        </Link>
        <p className="text-sm font-medium tracking-wider">
          ${product.price}.00
        </p>
      </div>
    </div>
  );
}
