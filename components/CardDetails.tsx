// components/CardDetails.tsx
"use client";

import { useState } from "react";

interface CardDetailsProps {
  onCheckout: () => void;
}

export default function CardDetails({ onCheckout }: CardDetailsProps) {
  const [selectedCard, setSelectedCard] = useState<"mastercard" | "visa" | "verve">("mastercard");
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");

  const formatCardNumber = (value: string): string => {
    const digits = value.replace(/\D/g, "").slice(0, 16);
    return digits.replace(/(.{4})/g, "$1 ").trim();
  };

  const formatExpiry = (value: string): string => {
    const digits = value.replace(/\D/g, "").slice(0, 4);
    if (digits.length >= 3) {
      return digits.slice(0, 2) + "/" + digits.slice(2);
    }
    return digits;
  };

  return (
    /* h-full para que ocupe todo el alto del panel */
    <div className="flex flex-col h-full bg-[#2c2c2c] md:rounded-r-2xl">

      {/* Formulario — flex-1 para empujar el botón al fondo */}
      <div className="flex-1 px-6 md:px-8 pt-8 md:pt-10 pb-6">

        {/* Título amarillo */}
        <h2 className="text-[#f5c518] text-2xl font-semibold mb-8">
          Card Details
        </h2>

        {/* Tipo de tarjeta */}
        <div className="mb-8">
          <p className="text-gray-400 text-sm mb-4">Select Card Type</p>
          <div className="flex items-center gap-6">

            {/* Mastercard */}
            <button
              onClick={() => setSelectedCard("mastercard")}
              className={`flex items-center transition-opacity ${
                selectedCard === "mastercard" ? "opacity-100" : "opacity-30 hover:opacity-60"
              }`}
            >
              <div className="relative flex items-center">
                <div className="w-7 h-7 rounded-full bg-red-500" />
                <div className="w-7 h-7 rounded-full bg-yellow-400 -ml-3" />
              </div>
            </button>

            {/* VISA */}
            <button
              onClick={() => setSelectedCard("visa")}
              className={`text-white font-bold italic text-lg tracking-widest transition-opacity ${
                selectedCard === "visa" ? "opacity-100" : "opacity-30 hover:opacity-60"
              }`}
            >
              VISA
            </button>

            {/* Verve */}
            <button
              onClick={() => setSelectedCard("verve")}
              className={`text-white text-sm font-medium transition-opacity ${
                selectedCard === "verve" ? "opacity-100" : "opacity-30 hover:opacity-60"
              }`}
            >
              Verve
            </button>

          </div>
        </div>

        {/* Número de tarjeta */}
        <div className="mb-8">
          <label className="text-gray-400 text-sm block mb-3">Card Number</label>
          <input
            type="text"
            value={cardNumber}
            onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
            placeholder="0000 0000 0000 0000"
            className="w-full bg-transparent border-b border-gray-600 text-white text-sm pb-2 outline-none placeholder-gray-600 focus:border-[#f5c518] transition-colors"
          />
        </div>

        {/* Expiración y CVV */}
        <div className="flex gap-8">
          <div className="flex-1">
            <label className="text-gray-400 text-sm block mb-3">Expiry Date</label>
            <input
              type="text"
              value={expiry}
              onChange={(e) => setExpiry(formatExpiry(e.target.value))}
              placeholder="MM / YY"
              className="w-full bg-transparent border-b border-gray-600 text-white text-sm pb-2 outline-none placeholder-gray-600 focus:border-[#f5c518] transition-colors"
            />
          </div>
          <div className="flex-1">
            <label className="text-gray-400 text-sm block mb-3">CVV</label>
            <input
              type="text"
              value={cvv}
              onChange={(e) => setCvv(e.target.value.replace(/\D/g, "").slice(0, 3))}
              placeholder="•••"
              className="w-full bg-transparent border-b border-gray-600 text-white text-sm pb-2 outline-none placeholder-gray-600 focus:border-[#f5c518] transition-colors"
            />
          </div>
        </div>

      </div>

      {/* Botón Checkout — siempre al fondo */}
      <button
        onClick={onCheckout}
        className="w-full bg-[#f5c518] text-[#1a1a1a] font-bold text-lg py-5 md:rounded-br-2xl hover:bg-[#e6b800] transition-colors tracking-wide flex-shrink-0"
      >
        Checkout
      </button>

    </div>
  );
}