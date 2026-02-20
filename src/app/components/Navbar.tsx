"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import { ShoppingCart, Menu, X } from "lucide-react";

export default function Navbar() {
  const [cartCount, setCartCount] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="bg-white/80 backdrop-blur-xl shadow-xl sticky top-0 z-50 border-b border-white/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <Link
            href="/"
            className="text-3xl font-black bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent hover:scale-105 transition-all"
          >
            E✦SHOP
          </Link>
          <div className="hidden md:flex items-center space-x-8">
            <Link
              href="/products"
              className="font-semibold text-gray-700 hover:text-blue-600 px-3 py-2 rounded-lg hover:bg-blue-50 transition-all duration-300"
            >
              Produk
            </Link>
            <Link
              href="/cart"
              className="relative font-semibold text-gray-700 hover:text-blue-600 px-3 py-2 rounded-lg hover:bg-blue-50 transition-all group"
            >
              <ShoppingCart
                size={24}
                className="group-hover:rotate-12 transition-all"
              />
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-6 w-6 flex items-center justify-center text-sm font-bold animate-pulse">
                {cartCount}
              </span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-all"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <Link
              href="/products"
              className="block font-semibold text-gray-700 hover:text-blue-600 px-3 py-2 rounded-lg hover:bg-blue-50"
            >
              Produk
            </Link>
            <Link
              href="/cart"
              className="flex items-center font-semibold text-gray-700 hover:text-blue-600 px-3 py-2 rounded-lg hover:bg-blue-50"
            >
              <ShoppingCart size={20} className="mr-2" />
              Keranjang ({cartCount})
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
