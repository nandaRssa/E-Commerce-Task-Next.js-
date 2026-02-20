"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { Product } from "@/types";

interface Props {
  product: Product;
}

export default function ProductChart({ product }: Props) {
  const ratingData = [
    {
      name: "Rating Produk",
      value: product.rating?.rate || 0,
      color: "#3b82f6",
    },
    { name: "Rating Maksimal", value: 5, color: "#94a3b8" },
  ];

  const salesData = [
    { month: "Jan", sales: 120 },
    { month: "Feb", sales: 150 },
    { month: "Mar", sales: 180 },
    { month: "Apr", sales: 170 },
    { month: "Mei", sales: 190 },
    { month: "Jun", sales: 210 },
  ];

  return (
    <div className="w-full bg-gradient-to-br from-white/80 to-blue-50/50 backdrop-blur-xl rounded-3xl p-8 border border-white/50 shadow-2xl">
      <h2 className="text-3xl font-black bg-gradient-to-r from-gray-900 to-blue-900 bg-clip-text text-transparent mb-8 text-center">
        📊
        <span className="text-2xl font-normal text-gray-600 ml-2">
          Analitik Produk
        </span>
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Rating Chart */}
        <div className="bg-white/90 backdrop-blur-sm p-8 rounded-2xl shadow-xl border border-blue-100 hover:shadow-2xl transition-all duration-300">
          <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-3">
            Rating ({product.rating?.count || 0} ulasan)
          </h3>
          <ResponsiveContainer width="100%" height={320}>
            <BarChart
              data={ratingData}
              margin={{ top: 20, right: 30, left: 20, bottom: 10 }}
            >
              <CartesianGrid
                strokeDasharray="4 4"
                stroke="#f8fafc"
                vertical={false}
              />
              <XAxis
                dataKey="name"
                stroke="#64748b"
                fontSize={13}
                fontWeight={600}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                domain={[0, 5]}
                stroke="#64748b"
                fontSize={13}
                tickCount={6}
                tickLine={false}
                axisLine={false}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "white",
                  border: "1px solid #e2e8f0",
                  borderRadius: "12px",
                  boxShadow: "0 20px 25px -5px rgba(0, 0,0, 0.1)",
                }}
              />
              <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                {ratingData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Sales Chart */}
        <div className="bg-white/90 backdrop-blur-sm p-8 rounded-2xl shadow-xl border border-emerald-100 hover:shadow-2xl transition-all duration-300">
          <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-3">
            Tren Penjualan Bulanan
          </h3>
          <ResponsiveContainer width="100%" height={320}>
            <BarChart
              data={salesData}
              margin={{ top: 20, right: 30, left: 20, bottom: 10 }}
            >
              <CartesianGrid
                strokeDasharray="4 4"
                stroke="#f8fafc"
                vertical={false}
              />
              <XAxis
                dataKey="month"
                stroke="#64748b"
                fontSize={14}
                fontWeight={700}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                stroke="#64748b"
                fontSize={13}
                tickLine={false}
                axisLine={false}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "white",
                  border: "1px solid #e2e8f0",
                  borderRadius: "12px",
                  boxShadow: "0 20px 25px -5px rgba(0, 0,0, 0.1)",
                }}
              />
              <Legend />
              <Bar
                dataKey="sales"
                fill="#10b981"
                radius={[8, 8, 0, 0]}
                background={{ fill: "#f1f5f9" }}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-gray-200">
        <div className="text-center p-6 bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-2xl shadow-lg hover:shadow-xl transition-all">
          <div className="text-4xl font-black mb-2">
            ★ {product.rating?.rate || 0}
          </div>
          <div className="text-lg font-semibold">Rating</div>
          <div className="text-sm opacity-90">
            {product.rating?.count || 0} Ulasan
          </div>
        </div>

        <div className="text-center p-6 bg-gradient-to-br from-emerald-500 to-emerald-600 text-white rounded-2xl shadow-lg hover:shadow-xl transition-all">
          <div className="text-4xl font-black mb-2">210</div>
          <div className="text-lg font-semibold">Penjualan</div>
          <div className="text-sm opacity-90">Bulan Juni</div>
        </div>

        <div className="text-center p-6 bg-gradient-to-br from-purple-500 to-purple-600 text-white rounded-2xl shadow-lg hover:shadow-xl transition-all">
          <div className="text-4xl font-black mb-2">#1</div>
          <div className="text-lg font-semibold">Ranking</div>
          <div className="text-sm opacity-90">Kategori</div>
        </div>
      </div>

      {/* Technique Badge */}
      <div className="mt-8 p-4 bg-gradient-to-r from-emerald-500/10 to-blue-500/10 border-2 border-emerald-200 rounded-2xl text-center">
        <span className="px-6 py-3 bg-emerald-500/20 text-emerald-800 rounded-full font-bold text-lg backdrop-blur-sm">
          🎨 CSR Interactive Chart + SSR Data
        </span>
      </div>
    </div>
  );
}
