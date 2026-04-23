"use client";

import Link from "next/link";
import { ShoppingBag, Search } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-white/90 backdrop-blur-sm border-b border-gray-100">
      <div className="max-w-screen-xl mx-auto px-6 lg:px-12">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="text-xl font-serif tracking-[0.3em] font-medium uppercase">
            LK royal
          </Link>

          {/* Nav Links */}
          <div className="hidden md:flex items-center space-x-10">
            <Link href="/" className="text-[11px] uppercase tracking-widest font-semibold hover:text-gold transition-colors">Shop</Link>
            <Link href="/#collections" className="text-[11px] uppercase tracking-widest font-semibold hover:text-gold transition-colors">Collections</Link>
            <Link href="/about" className="text-[11px] uppercase tracking-widest font-semibold hover:text-gold transition-colors">About</Link>
            <Link href="/contact" className="text-[11px] uppercase tracking-widest font-semibold hover:text-gold transition-colors">Contact</Link>
          </div>

          {/* Icons */}
          <div className="flex items-center space-x-6">
            <button aria-label="Search">
              <Search size={19} strokeWidth={1.5} />
            </button>
            <Link href="#" className="relative" aria-label="Cart">
              <ShoppingBag size={19} strokeWidth={1.5} />
              <span className="absolute -top-1.5 -right-1.5 bg-[#D4AF37] text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center">
                0
              </span>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
