import React, { useState } from "react";

function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed w-full top-0 left-0 bg-red-600 shadow-md z-50 text-white">
  <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
    
    <h1 className="text-xl font-bold">
      Le Palais des Chefs
    </h1>

    {/* Desktop Menu */}
    <nav className="hidden md:flex gap-8 font-medium">
      <a href="#" className="text-white hover:text-white/70 transition">
        Accueil
      </a>
      <a href="#" className="text-white hover:text-white/70 transition">
        Menu
      </a>
      <a href="#" className="text-white hover:text-white/70 transition">
        À propos
      </a>
      <a href="#" className="text-white hover:text-white/70 transition">
        Contact
      </a>
    </nav>

    {/* Mobile Button */}
    <button
      className="md:hidden text-2xl"
      onClick={() => setIsOpen(!isOpen)}
    >
      ☰
    </button>
  </div>

  {/* Mobile Menu */}
  {isOpen && (
    <div className="md:hidden bg-red-600 border-t border-white/20 px-6 py-4 flex flex-col gap-4 font-medium">
      <a href="#" className="text-white hover:text-white/70 transition">
        Accueil
      </a>
      <a href="#" className="text-white hover:text-white/70 transition">
        Menu
      </a>
      <a href="#" className="text-white hover:text-white/70 transition">
        À propos
      </a>
      <a href="#" className="text-white hover:text-white/70 transition">
        Contact
      </a>
    </div>
  )}
</header>
  );
}

export default Header;
