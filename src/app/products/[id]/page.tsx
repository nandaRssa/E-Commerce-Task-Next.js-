// app/products/[id]/page.tsx
import { api } from "@/lib/api";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import ProductChart from "./ProductChart";
import AddToCartButton from "../../components/AddToCartButton";
// ✅ IMPORT COMPONENT BARU
import DirectCheckoutButton from "../../components/DirectCheckoutButton";

export const dynamic = "force-dynamic";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function ProductDetail({ params }: Props) {
  const { id } = await params;
  const product = await api.products.byId(id);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <Link
          href="/products"
          className="inline-flex items-center gap-3 mb-12 text-blue-600 hover:text-blue-700 font-semibold transition-colors group"
        >
          <ArrowLeft
            size={24}
            className="group-hover:-translate-x-1 transition-transform"
          />
          Kembali ke Produk
        </Link>

        {/* Product Hero Section */}
        <div className="grid lg:grid-cols-2 gap-12 items-start mb-20">
          {/* Image */}
          <div className="group relative">
            <div className="w-full h-96 lg:h-[500px] rounded-3xl overflow-hidden shadow-2xl bg-gradient-to-br from-gray-100 to-gray-200 group-hover:shadow-3xl transition-all duration-500">
              <img
                src={
                  product.image.includes("81fPKd")
                    ? "https://i.dummyjson.com/400x500/10/90"
                    : product.image
                }
                alt={product.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-8 lg:pt-12">
            <div>
              <h1 className="text-4xl lg:text-6xl font-black bg-gradient-to-r from-gray-900 to-slate-800 bg-clip-text text-transparent mb-6 leading-tight">
                {product.title}
              </h1>
              <div className="text-6xl lg:text-7xl font-black bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-8">
                ${product.price}
              </div>

              {/* Rating */}
              <div className="flex items-center gap-4 mb-8 p-4 bg-yellow-50 rounded-2xl">
                <div className="flex items-center text-yellow-400 text-3xl">
                  ★ ★ ★ ★ ☆
                </div>
                <div className="text-2xl font-bold text-gray-900">
                  {product.rating.rate}/5
                </div>
                <div className="text-lg text-gray-600">
                  ({product.rating.count} ulasan)
                </div>
              </div>

              {/* Description */}
              <p className="text-xl text-gray-700 leading-relaxed mb-10 bg-white/60 backdrop-blur-sm p-8 rounded-3xl border border-gray-200 shadow-lg">
                {product.description}
              </p>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <AddToCartButton product={product} />
              {/* ✅ GANTI DENGAN COMPONENT BARU */}
              <DirectCheckoutButton product={product} />
            </div>
          </div>
        </div>

        {/* PRODUCT CHART */}
        <section className="mb-24">
          <ProductChart product={product} />
        </section>

        {/* Technique Badge */}
        <div className="text-center p-12 bg-gradient-to-r from-emerald-50 via-blue-50 to-purple-50 rounded-4xl border-4 border-white/50 shadow-2xl backdrop-blur-xl">
          <div className="inline-flex items-center gap-4 bg-gradient-to-r from-emerald-500 to-teal-600 text-white px-12 py-6 rounded-3xl font-black text-2xl shadow-3xl">
            SSR + CSR Cart + Interactive Charts + Direct Checkout
          </div>
        </div>
      </div>
    </div>
  );
}
