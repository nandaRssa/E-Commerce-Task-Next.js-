import Link from "next/link";

export const dynamic = "force-static";

export default function HomePage() {
  return (
    <div className="text-center py-20 px-4">
      <div className="w-24 h-24 mx-auto mb-8 bg-blue-100 rounded-full flex items-center justify-center text-3xl"></div>
      <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-6">
        Selamat Datang di E-Shop
      </h1>
      <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed">
        Next.js App Router + Turbopack dengan 3 teknik rendering: SSR, CSR, SSG
        + FakeStore API
      </p>
      <Link
        href="/products"
        className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-8 rounded-lg text-lg transition-all duration-200 inline-block mb-12"
      >
        Lihat Produk (SSR)
      </Link>

      <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
        <div className="p-6 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl border">
          <h3 className="text-2xl font-bold mb-4 text-gray-800">
            Server-Side Rendering
          </h3>
          <p className="text-gray-600">
            Products page - data fresh setiap request, SEO optimal
          </p>
        </div>
        <div className="p-6 bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl border">
          <h3 className="text-2xl font-bold mb-4 text-gray-800">
            Client-Side Rendering
          </h3>
          <p className="text-gray-600">
            Cart page - interaktif dengan React state
          </p>
        </div>
        <div className="p-6 bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl border">
          <h3 className="text-2xl font-bold mb-4 text-gray-800">
            Static Site Generation
          </h3>
          <p className="text-gray-600">Halaman ini - super cepat dan ringan</p>
        </div>
      </div>

      <p className="mt-12 text-sm text-gray-500 font-medium">
        <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full">
          Technique: SSG (Static)
        </span>
      </p>
    </div>
  );
}
