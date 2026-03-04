import React from "react";

function Footer() {
  return (
    <footer className="bg-red-600 text-white px-6 py-12 mt-20">
  <div className="max-w-6xl mx-auto grid gap-8 md:grid-cols-3 text-center md:text-left">
    
    <div>
      <h2 className="font-bold text-lg mb-4">
        Le Palais des Chefs
      </h2>
      <p className="text-sm text-white/80">
        Une expérience gastronomique raffinée alliant tradition et modernité.
      </p>
    </div>

    <div>
      <h3 className="font-semibold mb-4">
        Navigation
      </h3>
      <ul className="space-y-2 text-sm">
        <li>
          <a href="#" className="text-white hover:text-white/70 transition">
            Accueil
          </a>
        </li>
        <li>
          <a href="#" className="text-white hover:text-white/70 transition">
            Menu
          </a>
        </li>
        <li>
          <a href="#" className="text-white hover:text-white/70 transition">
            À propos
          </a>
        </li>
        <li>
          <a href="#" className="text-white hover:text-white/70 transition">
            Contact
          </a>
        </li>
      </ul>
    </div>

    <div>
      <h3 className="font-semibold mb-4">
        Contact
      </h3>
      <p className="text-sm text-white/80">123 Rue de la Gastronomie</p>
      <p className="text-sm text-white/80">75000 Paris</p>
      <p className="text-sm text-white/80">+33 7 00 00 00 00</p>
    </div>

  </div>

  <div className="text-center text-xs text-white/70 mt-10 border-t border-white/20 pt-6">
    © {new Date().getFullYear()} Le Palais des Chefs. Tous droits réservés.
  </div>
</footer>
  );
}

export default Footer;
