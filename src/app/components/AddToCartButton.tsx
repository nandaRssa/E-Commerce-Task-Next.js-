// src/components/AddToCartButton.tsx
"use client";

import { useCart } from "@/context/CartContext";
import { Product } from "@/types";

interface AddToCartButtonProps {
  product: Product;
  className?: string;
}

export default function AddToCartButton({
  product,
  className = "",
}: AddToCartButtonProps) {
  const { addToCart, items } = useCart();
  const currentItem = items.find((item) => item.product.id === product.id);

  const handleAddToCart = () => {
    addToCart(product);
    // Optional: Tampilkan notifikasi kecil
    const notification = document.createElement("div");
    notification.className =
      "fixed top-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg animate-slide-in";
    notification.textContent = `${product.title} ditambahkan ke keranjang!`;
    document.body.appendChild(notification);
    setTimeout(() => notification.remove(), 2000);
  };

  return (
    <button
      onClick={handleAddToCart}
      className={`bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-black py-6 px-12 rounded-3xl text-xl shadow-2xl hover:shadow-3xl hover:-translate-y-2 transition-all duration-500 group ${className}`}
    >
      Tambah ke Keranjang
      {currentItem && (
        <span className="ml-3 bg-white text-blue-600 px-3 py-1 rounded-full text-sm font-bold">
          {currentItem.quantity}
        </span>
      )}
      <svg
        className="w-6 h-6 ml-2 group-hover:translate-x-1 transition-transform inline"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M17 8l4 4m0 0l-4 4m4-4H3"
        />
      </svg>
    </button>
  );
}
