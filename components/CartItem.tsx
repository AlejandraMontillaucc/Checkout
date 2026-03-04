// components/CartItem.tsx
"use client";

import { CartItemType } from "@/data/cartData";

interface CartItemProps {
  item: CartItemType;
  onIncrease: (id: number) => void;
  onDecrease: (id: number) => void;
  onRemove: (id: number) => void;
}

export default function CartItem({
  item,
  onIncrease,
  onDecrease,
  onRemove,
}: CartItemProps) {
  return (
    <div className="flex items-center bg-white rounded-lg px-4 py-3 mb-3 shadow-sm">

      {/* Imagen redonda */}
      <div className="w-14 h-14 rounded-full overflow-hidden bg-gray-100 flex-shrink-0 flex items-center justify-center">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Nombre y referencia */}
      <div className="ml-4 w-36 flex-shrink-0">
        <p className="text-sm font-semibold text-gray-800">{item.name}</p>
        <p className="text-xs text-gray-400">{item.ref}</p>
      </div>

      {/* Color */}
      <div className="w-14 flex-shrink-0">
        <p className="text-sm text-gray-600">{item.color}</p>
      </div>

      {/* Botones cantidad */}
      <div className="flex flex-col items-center ml-4 flex-shrink-0">
        <button
          onClick={() => onIncrease(item.id)}
          className="w-5 h-5 bg-gray-200 rounded-sm flex items-center justify-center text-gray-600 text-xs hover:bg-gray-300"
        >
          +
        </button>
        <span className="text-sm font-medium my-1 text-gray-700 w-5 text-center">
          {item.quantity}
        </span>
        <button
          onClick={() => onDecrease(item.id)}
          className="w-5 h-5 bg-gray-200 rounded-sm flex items-center justify-center text-gray-600 text-xs hover:bg-gray-300"
        >
          −
        </button>
      </div>

      {/* Precio */}
      <div className="ml-auto mr-6">
        <p className="text-sm font-semibold text-gray-800">
          {(item.price * item.quantity).toLocaleString("en-NG", {
            minimumFractionDigits: 2,
          })}{" "}
          NGN
        </p>
      </div>

      {/* Eliminar */}
      <button
        onClick={() => onRemove(item.id)}
        className="text-gray-400 hover:text-gray-600 text-xl leading-none"
      >
        ×
      </button>
    </div>
  );
}