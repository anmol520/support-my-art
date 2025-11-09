"use client";
import { useState } from "react";

export default function SupportModal({ open, onClose }) {
  const [amount, setAmount] = useState("");

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">
      <div className="bg-white p-6 rounded-2xl w-80 shadow-lg text-center">
        <h2 className="text-2xl font-semibold mb-2">Buy Me a Coffee ☕</h2>
        <p className="text-gray-600 mb-4">Enter an amount to support</p>
        <input
          type="number"
          placeholder="e.g. 100"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="border border-gray-300 rounded-md w-full py-2 px-3 mb-4"
        />
        <div className="flex gap-3 justify-center">
          <button
            onClick={() => {
              alert(`Thank you for supporting ₹${amount}!`);
              setAmount("");
              onClose();
            }}
            className="bg-yellow-500 text-white px-4 py-2 rounded-md hover:bg-yellow-600 transition"
          >
            Pay
          </button>
          <button
            onClick={onClose}
            className="bg-gray-200 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-300 transition"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
