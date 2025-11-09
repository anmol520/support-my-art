 "use client";
import { useState } from "react";
import SupportButton from "./components/SupportButton";
import SupportModal from "./components/SupportModal";

export default function Home() {
  const [open, setOpen] = useState(false);

  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-yellow-50 text-center px-4">
      <img
        src="https://i.pravatar.cc/150?img=3"
        alt="Profile"
        className="w-32 h-32 rounded-full mb-4 shadow-lg"
      />
      <h1 className="text-4xl font-bold text-yellow-900 mb-2">Anmol Srivastav</h1>
      <p className="text-gray-700 mb-6">
        Hey 👋 I’m building awesome web projects! If you like my work, support me with a coffee ☕
      </p>
      <SupportButton onClick={() => setOpen(true)} />
      <SupportModal open={open} onClose={() => setOpen(false)} />
    </main>
  );
}
