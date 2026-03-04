// app/cart/page.tsx
"use client";

import { useState } from "react";
import CartItem from "@/components/CartItem";
import CardDetails from "@/components/CardDetails";
import { cartItems as initialItems } from "@/data/cartData";
import type { CartItemType } from "@/data/cartData";

export default function CartPage() {
  const [items, setItems] = useState<CartItemType[]>(initialItems);
  const [panelOpen, setPanelOpen] = useState(true);

  const handleIncrease = (id: number) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  const handleDecrease = (id: number) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );
  };

  const handleRemove = (id: number) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleCheckout = () => {
    alert(`Total: ${subtotal.toLocaleString()} NGN`);
  };

  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="min-h-screen bg-gray-200 flex items-center justify-center p-4 md:p-8">

      {/* Contenedor principal */}
      <div className="w-full max-w-5xl flex flex-col md:flex-row rounded-2xl shadow-2xl overflow-hidden min-h-[600px] md:h-[600px]">

        {/* ── PANEL IZQUIERDO: CARRITO ── */}
        <div className="flex-1 bg-[#efefef] px-6 md:px-10 py-8 flex flex-col min-h-0">

          {/* Header */}
          <div className="flex items-center gap-3 mb-6 flex-shrink-0">
            <span className="font-light text-gray-700 border border-gray-400 rounded-full w-8 h-8 flex items-center justify-center text-sm flex-shrink-0">
              Q
            </span>
            <div className="w-px h-6 bg-gray-400" />
            <h1 className="text-lg font-semibold text-gray-600 tracking-wide">
              Your Shopping Cart
            </h1>
          </div>

          {/* Lista productos — scrollable si hay muchos items */}
          <div className="flex-1 overflow-y-auto pr-1">
            {items.map((item) => (
              <CartItem
                key={item.id}
                item={item}
                onIncrease={handleIncrease}
                onDecrease={handleDecrease}
                onRemove={handleRemove}
              />
            ))}
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between mt-6 pt-2 flex-shrink-0">
            <button className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-800 transition-colors">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Back to Shop
            </button>
            <div className="text-sm text-gray-600">
              Subtotal:{" "}
              <span className="font-bold text-gray-900">
                {subtotal.toLocaleString("en-NG", { minimumFractionDigits: 2 })} NGN
              </span>
            </div>
          </div>

        </div>

        {/* ── PANEL DERECHO: TARJETA + TOGGLE ── */}
        <div className="relative flex flex-shrink-0">

          {/* Botón 3 puntos — solo visible en desktop */}
          <button
            onClick={() => setPanelOpen(!panelOpen)}
            className="hidden md:flex absolute -left-3 top-1/2 -translate-y-1/2 z-10 bg-[#2c2c2c] rounded-full w-6 flex-col items-center justify-center gap-1 py-3 shadow-lg hover:bg-[#3a3a3a] transition-colors"
          >
            <span className={`w-1 h-1 rounded-full transition-colors ${panelOpen ? "bg-[#f5c518]" : "bg-gray-500"}`} />
            <span className="w-1 h-1 rounded-full bg-gray-500" />
            <span className="w-1 h-1 rounded-full bg-gray-500" />
          </button>

          {/* Panel deslizable en desktop, siempre visible en mobile */}
          <div
            className={`
              w-full md:transition-all md:duration-500 md:ease-in-out
              ${panelOpen ? "md:w-80 md:opacity-100" : "md:w-0 md:opacity-0 md:overflow-hidden"}
            `}
          >
            <div className="md:w-80 w-full h-full">
              <CardDetails onCheckout={handleCheckout} />
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}