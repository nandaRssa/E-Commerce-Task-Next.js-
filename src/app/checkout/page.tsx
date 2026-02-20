// app/checkout/page.tsx
"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart } from "../../context/CartContext";
import {
  ArrowLeft,
  Truck,
  CreditCard,
  MapPin,
  CheckCircle,
} from "lucide-react";

// ✅ TAMBAHKAN TYPE UNTUK CART ITEM
interface CartItem {
  product: {
    id: number;
    title: string;
    price: number;
    description: string;
    category: string;
    image: string;
    rating: {
      rate: number;
      count: number;
    };
  };
  quantity: number;
}

export default function CheckoutPage() {
  const { items, totalPrice, clearCart } = useCart();
  const cartItems = items as CartItem[];

  const [step, setStep] = useState(1);
  const [showSuccess, setShowSuccess] = useState(false);

  // Form state
  const [address, setAddress] = useState({
    nama: "",
    phone: "",
    alamat: "",
    kota: "",
    kodePos: "",
  });

  const [payment, setPayment] = useState("transfer");

  const handleAddressSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(2);
  };

  const handleCheckout = () => {
    setShowSuccess(true);

    setTimeout(() => {
      clearCart();
      setShowSuccess(false);
      window.location.href = "/products";
    }, 3000);
  };

  if (cartItems.length === 0 && !showSuccess) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 py-12">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="bg-white rounded-3xl shadow-2xl p-12">
            <div className="w-24 h-24 mx-auto mb-6 bg-gray-100 rounded-full flex items-center justify-center text-4xl">
              🛒
            </div>
            <h1 className="text-3xl font-bold mb-4">Keranjang Kosong</h1>
            <p className="text-gray-600 mb-8">
              Tambahkan produk dulu sebelum checkout
            </p>
            <Link
              href="/products"
              className="inline-block bg-blue-600 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-blue-700 transition"
            >
              Lihat Produk
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 py-12">
      <div className="max-w-6xl mx-auto px-4">
        {/* Back Button */}
        <Link
          href="/products"
          className="inline-flex items-center gap-2 mb-8 text-blue-600 hover:text-blue-700 font-semibold transition-colors"
        >
          <ArrowLeft size={20} />
          Kembali ke Produk
        </Link>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Checkout Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Progress Steps */}
            <div className="bg-white rounded-2xl shadow-xl p-6">
              <div className="flex items-center justify-between">
                {[1, 2].map((s) => (
                  <div key={s} className="flex items-center flex-1">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                        step >= s
                          ? "bg-blue-600 text-white"
                          : "bg-gray-200 text-gray-600"
                      }`}
                    >
                      {s}
                    </div>
                    <div
                      className={`flex-1 h-1 mx-2 ${
                        step > s ? "bg-blue-600" : "bg-gray-200"
                      }`}
                    />
                  </div>
                ))}
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                    step >= 2
                      ? "bg-blue-600 text-white"
                      : "bg-gray-200 text-gray-600"
                  }`}
                >
                  3
                </div>
              </div>
              <div className="flex justify-between mt-2 text-sm font-medium">
                <span>Alamat</span>
                <span>Pembayaran</span>
                <span>Selesai</span>
              </div>
            </div>

            {/* Step 1: Alamat */}
            {step === 1 && (
              <div className="bg-white rounded-2xl shadow-xl p-8">
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                  <MapPin className="text-blue-600" />
                  Alamat Pengiriman
                </h2>

                <form onSubmit={handleAddressSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Nama Lengkap
                      </label>
                      <input
                        type="text"
                        required
                        value={address.nama}
                        onChange={(e) =>
                          setAddress({ ...address, nama: e.target.value })
                        }
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        No. Telepon
                      </label>
                      <input
                        type="tel"
                        required
                        value={address.phone}
                        onChange={(e) =>
                          setAddress({ ...address, phone: e.target.value })
                        }
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="08123456789"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Alamat Lengkap
                    </label>
                    <textarea
                      required
                      value={address.alamat}
                      onChange={(e) =>
                        setAddress({ ...address, alamat: e.target.value })
                      }
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      rows={3}
                      placeholder="Jl. Contoh No. 123, RT/RW 001/002"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Kota/Kabupaten
                      </label>
                      <input
                        type="text"
                        required
                        value={address.kota}
                        onChange={(e) =>
                          setAddress({ ...address, kota: e.target.value })
                        }
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Jakarta"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Kode Pos
                      </label>
                      <input
                        type="text"
                        required
                        value={address.kodePos}
                        onChange={(e) =>
                          setAddress({ ...address, kodePos: e.target.value })
                        }
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="12345"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-6 rounded-xl text-lg transition-all duration-300 mt-4"
                  >
                    Lanjut ke Pembayaran
                  </button>
                </form>
              </div>
            )}

            {/* Step 2: Pembayaran */}
            {step === 2 && (
              <div className="bg-white rounded-2xl shadow-xl p-8">
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                  <CreditCard className="text-blue-600" />
                  Metode Pembayaran
                </h2>

                <div className="space-y-4">
                  {[
                    { id: "transfer", name: "Transfer Bank", icon: "🏦" },
                    { id: "cod", name: "Cash on Delivery", icon: "💵" },
                    { id: "cc", name: "Kartu Kredit", icon: "💳" },
                  ].map((method) => (
                    <label
                      key={method.id}
                      className={`flex items-center p-6 border-2 rounded-xl cursor-pointer transition-all ${
                        payment === method.id
                          ? "border-blue-600 bg-blue-50"
                          : "border-gray-200 hover:border-blue-300"
                      }`}
                    >
                      <input
                        type="radio"
                        name="payment"
                        value={method.id}
                        checked={payment === method.id}
                        onChange={(e) => setPayment(e.target.value)}
                        className="hidden"
                      />
                      <span className="text-3xl mr-4">{method.icon}</span>
                      <span className="text-lg font-semibold">
                        {method.name}
                      </span>
                    </label>
                  ))}
                </div>

                <button
                  onClick={handleCheckout}
                  className="w-full bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white font-bold py-5 px-6 rounded-xl text-xl transition-all duration-300 mt-6 shadow-xl"
                >
                  Konfirmasi Checkout
                </button>
              </div>
            )}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-xl p-6 sticky top-4">
              <h3 className="text-xl font-bold mb-6">Ringkasan Belanja</h3>

              <div className="space-y-4 mb-6">
                {cartItems.slice(0, 3).map((item) => (
                  <div key={item.product.id} className="flex gap-3">
                    <div className="w-16 h-16 rounded-lg bg-gray-100 overflow-hidden">
                      <img
                        src={item.product.image}
                        alt={item.product.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold line-clamp-2 text-sm">
                        {item.product.title}
                      </p>
                      <p className="text-sm text-gray-600">
                        {item.quantity}x @ ${item.product.price}
                      </p>
                    </div>
                  </div>
                ))}
                {cartItems.length > 3 && (
                  <p className="text-sm text-gray-500 text-center">
                    +{cartItems.length - 3} produk lainnya
                  </p>
                )}
              </div>

              <div className="border-t pt-4">
                <div className="flex justify-between mb-2">
                  <span>Total Harga</span>
                  <span className="font-bold text-lg">${totalPrice}</span>
                </div>
                <div className="flex justify-between mb-2 text-green-600">
                  <span>Ongkir</span>
                  <span>Gratis</span>
                </div>
                <div className="flex justify-between font-bold text-xl mt-4 pt-4 border-t">
                  <span>Total</span>
                  <span className="text-blue-600">${totalPrice}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Success Modal */}
      {showSuccess && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white rounded-3xl p-12 max-w-md mx-4 text-center shadow-2xl animate-scale-in">
            <div className="w-24 h-24 mx-auto mb-6 bg-emerald-100 rounded-full flex items-center justify-center">
              <CheckCircle className="w-12 h-12 text-emerald-600" />
            </div>
            <h2 className="text-3xl font-bold mb-4">Pesanan Berhasil!</h2>
            <p className="text-gray-600 mb-8">
              Terima kasih telah berbelanja. Pesanan Anda akan segera diproses.
            </p>
            <div className="animate-pulse text-sm text-gray-500">
              Mengalihkan ke halaman produk...
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes scale-in {
          from {
            transform: scale(0.9);
            opacity: 0;
          }
          to {
            transform: scale(1);
            opacity: 1;
          }
        }
        .animate-scale-in {
          animation: scale-in 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}
