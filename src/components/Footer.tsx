import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-xl font-serif tracking-widest mb-6">LK ROYAL</h3>
            <p className="text-luxury-gray max-w-sm leading-relaxed mb-6">
              Crafting olfactory experiences that transcend time. Our perfumes are curated for those who appreciate the finer things in life.
            </p>
          </div>
          
          <div>
            <h4 className="text-xs uppercase tracking-widest font-bold mb-6">Customer Care</h4>
            <ul className="space-y-4 text-sm text-luxury-gray">
              <li><Link href="#" className="hover:text-gold transition-colors">Shipping & Returns</Link></li>
              <li><Link href="#" className="hover:text-gold transition-colors">Fragrance Finder</Link></li>
              <li><Link href="#" className="hover:text-gold transition-colors">Privacy Policy</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-widest font-bold mb-6">Connect</h4>
            <ul className="space-y-4 text-sm text-luxury-gray">
              <li><Link href="#" className="hover:text-gold transition-colors">Instagram</Link></li>
              <li><Link href="#" className="hover:text-gold transition-colors">Pinterest</Link></li>
              <li><Link href="#" className="hover:text-gold transition-colors">Facebook</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-50 pt-8 flex flex-col md:flex-row justify-between items-center text-[10px] uppercase tracking-[0.2em] text-gray-400">
          <p>© 2024 LK ROYAL. ALL RIGHTS RESERVED.</p>
          <p className="mt-4 md:mt-0">MADE FOR THE DISCERNING.</p>
        </div>
      </div>
    </footer>
  );
}
