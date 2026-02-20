// src/app/components/DirectCheckoutButton.tsx
"use client";

import { useRouter } from "next/navigation";
import { useCart } from "../../context/CartContext";
import { Product } from "@/types";

interface DirectCheckoutButtonProps {
  product: Product;
}

export default function DirectCheckoutButton({
  product,
}: DirectCheckoutButtonProps) {
  const router = useRouter();
  const { setCheckoutItem } = useCart();

  const handleDirectCheckout = () => {
    // Set keranjang dengan produk ini (hapus produk lain)
    setCheckoutItem(product);
    // Redirect ke halaman checkout
    router.push("/checkout");
  };

  return (
    <button
      onClick={handleDirectCheckout}
      className="bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white font-black py-6 px-12 rounded-3xl text-xl shadow-2xl hover:shadow-3xl hover:-translate-y-2 transition-all duration-500 group text-center w-full"
    >
      <span className="flex items-center justify-center gap-2">
        ⚡ Checkout Langsung
        <svg
          className="w-6 h-6 group-hover:translate-x-1 transition-transform"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M13 7l5 5m0 0l-5 5m5-5H6"
          />
        </svg>
      </span>
    </button>
  );
}
