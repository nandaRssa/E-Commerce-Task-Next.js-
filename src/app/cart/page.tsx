// src/app/cart/page.tsx
"use client";

import { useCart } from "@/context/CartContext";
import { Trash2, Minus, Plus } from "lucide-react";
import Link from "next/link"; // ✅ Import Link (sudah benar)

export default function CartPage() {
  const { items, removeFromCart, updateQuantity, clearCart, totalPrice } =
    useCart();

  if (items.length === 0) {
    return (
      <div className="text-center py-20">
        <div className="w-24 h-24 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center text-3xl">
          🛒
        </div>
        <h2 className="text-2xl font-bold mb-4 text-gray-800">
          Keranjang Kosong
        </h2>
        <p className="text-gray-600 mb-8 max-w-md mx-auto">
          Belum ada produk di keranjang Anda. Tambahkan produk dari halaman
          produk!
        </p>
        <Link
          href="/products"
          className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-8 rounded-lg inline-block transition-all duration-200 shadow-lg hover:shadow-xl"
        >
          Mulai Belanja
        </Link>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">
          Keranjang Belanja ({items.length})
        </h1>
        {items.length > 0 && (
          <button
            onClick={clearCart}
            className="text-red-600 hover:text-red-800 font-medium text-lg transition-colors px-4 py-2 rounded-lg hover:bg-red-50"
          >
            Kosongkan Keranjang
          </button>
        )}
      </div>

      <div className="space-y-4 mb-8">
        {items.map((item) => (
          <div
            key={item.product.id}
            className="bg-white rounded-xl shadow-lg p-6 flex gap-6 hover:shadow-xl transition-all duration-200 border border-gray-100"
          >
            {/* Image */}
            <div className="relative w-24 h-24 flex-shrink-0 rounded-lg overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200 shadow-md">
              <img
                src={item.product.image}
                alt={item.product.title}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.currentTarget.src = "https://i.dummyjson.com/200x200/10/90";
                }}
              />
            </div>

            <div className="flex-1 min-w-0 py-2">
              <h3 className="font-semibold text-lg mb-1 line-clamp-2">
                {item.product.title}
              </h3>
              <p className="text-2xl font-bold text-blue-600 mb-1">
                ${item.product.price}
              </p>
              <p className="text-sm text-gray-500">{item.product.category}</p>
            </div>

            <div className="flex flex-col items-center gap-3">
              <div className="flex items-center bg-gray-100 rounded-full px-3 py-1">
                <button
                  onClick={() =>
                    updateQuantity(item.product.id, item.quantity - 1)
                  }
                  className="p-1 hover:bg-gray-200 rounded-full transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                  disabled={item.quantity <= 1}
                >
                  <Minus size={16} />
                </button>
                <span className="mx-3 font-bold text-lg min-w-[2.5rem] text-center bg-white px-3 py-1 rounded-full shadow-sm">
                  {item.quantity}
                </span>
                <button
                  onClick={() =>
                    updateQuantity(item.product.id, item.quantity + 1)
                  }
                  className="p-1 hover:bg-gray-200 rounded-full transition-all duration-200"
                >
                  <Plus size={16} />
                </button>
              </div>
              <button
                onClick={() => removeFromCart(item.product.id)}
                className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-all duration-200 hover:scale-110 shadow-sm hover:shadow-md"
                title="Hapus dari keranjang"
              >
                <Trash2 size={20} />
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-gradient-to-r from-white to-gray-50 rounded-xl shadow-xl p-8 border border-gray-100">
        <div className="text-4xl font-bold text-gray-900 text-right mb-8">
          Total:{" "}
          <span className="text-blue-600">${totalPrice.toLocaleString()}</span>
        </div>
        <Link href="/checkout">
          <button className="w-full bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white py-5 rounded-2xl text-xl font-bold transition-all duration-300 shadow-2xl hover:shadow-3xl hover:-translate-y-1 transform">
            Checkout Sekarang
          </button>
        </Link>
      </div>
    </div>
  );
}
