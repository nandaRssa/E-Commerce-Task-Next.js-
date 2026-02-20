"use client";
import Link from "next/link";
import { Product } from "@/types";
import { ShoppingCart } from "lucide-react";

interface Props {
  product: Product;
}

export default function ProductCard({ product }: Props) {
  const getImageUrl = (image: string) => {
    if (!image || image.includes("81fPKd-2AYL")) {
      return "https://i.dummyjson.com/200x300/10/90";
    }
    return image;
  };

  return (
    <Link href={`/products/${product.id}`} className="group">
      <div className="bg-white rounded-xl shadow-lg hover:shadow-xl border border-gray-100 p-6 hover:-translate-y-1 transition-all duration-300 h-full flex flex-col">
        <div className="relative w-full h-48 mb-4 overflow-hidden rounded-lg bg-gradient-to-br from-gray-100 to-gray-200">
          <img
            src={getImageUrl(product.image)}
            alt={product.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            onError={(e) => {
              e.currentTarget.src = "https://i.dummyjson.com/200x300/10/90";
              e.currentTarget.style.background = "#f3f4f6";
            }}
          />
        </div>
        <h3 className="font-semibold text-lg mb-2 line-clamp-2">
          {product.title}
        </h3>
        <p className="text-2xl font-bold text-blue-600 mb-4">
          ${product.price}
        </p>
        <div className="flex items-center text-yellow-400 mb-4">
          <span className="text-sm font-medium">★ {product.rating.rate}</span>
          <span className="text-sm text-gray-500 ml-1">
            ({product.rating.count})
          </span>
        </div>
        <button className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-all duration-200 flex items-center justify-center gap-2 mt-auto">
          <ShoppingCart size={20} />
          View Details
        </button>
      </div>
    </Link>
  );
}
