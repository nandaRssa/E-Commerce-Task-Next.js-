import Link from "next/link";
import { Product } from "@/types";
import { api } from "@/lib/api";

export const dynamic = "force-dynamic";

export default async function ProductsPage() {
  const products = await api.products.all();

  return (
    <div>
      <h1 className="text-4xl font-bold mb-12">
        Semua Produk ({products.length})
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {products.map((product) => (
          <Link
            key={product.id}
            href={`/products/${product.id}`}
            className="group"
          >
            <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl border hover:-translate-y-1 transition-all">
              <div className="w-full h-48 mb-4 rounded-lg bg-gray-100 overflow-hidden">
                <img
                  src={
                    product.image.includes("81fPKd")
                      ? "https://i.dummyjson.com/300x300/10/90"
                      : product.image
                  }
                  alt={product.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="font-semibold text-lg mb-3 line-clamp-2">
                {product.title}
              </h3>
              <p className="text-2xl font-bold text-blue-600 mb-4">
                ${product.price}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
