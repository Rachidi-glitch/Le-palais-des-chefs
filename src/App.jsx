import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Header from "./components/Header";
import Footer from "./components/Footer";
import { ArrowRight } from "lucide-react";

function App() {

  const menuItems = [
    {
      name: "Crispy Sesame Shrimp Bites",
      price: "$12.00",
      image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38"
    },
    {
      name: "Creamy Shrimp Pasta",
      price: "$12.00",
      image: "https://images.unsplash.com/photo-1525755662778-989d0524087e"
    },
    {
      name: "Grilled Salmon Platter",
      price: "$12.00",
      image: "https://images.unsplash.com/photo-1544025162-d76694265947"
    },
    {
      name: "Sesame Shrimp Bites",
      price: "$12.00",
      image: "https://images.unsplash.com/photo-1559847844-5315695dadae"
    },
    {
      name: "Seafood Linguine",
      price: "$12.00",
      image: "https://images.unsplash.com/photo-1539586345401-51d5bfba7ac0?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
      name: "Steak & Veggie Medley",
      price: "$12.00",
      image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141"
    }
  ];

  return (
    <>
      <Header />

      <main className="pt-24">

        {/* HERO */}
        <section
  className="relative flex flex-col items-start justify-center text-left h-screen bg-cover bg-center"
  style={{
    backgroundImage:
      "url('https://images.unsplash.com/photo-1504674900247-0877df9cc836')",
  }}
>
  <div className="absolute inset-0 bg-black/50"></div>

  <div className="relative z-10 max-w-xl px-6">
    <h1 className="text-4xl md:text-6xl font-bold text-white">
      Faites de chaque repas un moment
    </h1>

    <p className="mt-4 text-lg text-gray-200">
      Des plats délicieux préparés avec soin et des ingrédients frais
    </p>

    <div className="mt-8 flex gap-4 justify-start">
      <button className="px-6 py-3 bg-red-600 text-white font-semibold rounded-full">
        Explorer les menus
      </button>

      <button className="px-6 py-3 border border-white text-white font-semibold rounded-full">
        Commandez maintenant
      </button>
    </div>
  </div>
</section>

        {/* FULL WIDTH SCROLLING BUTTON */}
<section className="w-full overflow-hidden bg-red-600">
  <button className="w-full py-4 text-black font-semibold text-lg relative overflow-hidden">
    
    <div className="text-white whitespace-nowrap animate-marquee">
      🍕 — Ingrédients frais — Livraison rapide — Réservez votre table dès maintenant — Offres spéciales — 🍕
    </div>

  </button>
</section>

        {/* MENU PREVIEW */}
        <section className="bg-gray-50 px-6 py-16">
          <h2 className="text-center text-3xl font-bold">Nos menus</h2>

          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {menuItems.map((item, idx) => (
              <div
                key={idx}
                className="bg-white shadow-md rounded-2xl overflow-hidden hover:shadow-xl transition duration-300"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-48 w-full object-cover"
                />

                <div className="p-6">
                  <h3 className="font-semibold text-lg">{item.name}</h3>
                  <p className="mt-2 text-gray-500">{item.price}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 flex gap-4 justify-center">
            <button className="px-6 py-3 bg-red-600 text-white font-semibold rounded-lg hover:bg-red-600 transition duration-300 flex items-center gap-2">
              Tout explorer<ArrowRight size={18} />
            </button>
          </div>
        </section>

        {/* ABOUT */}
        <section className="relative flex flex-col items-center justify-center text-center h-85 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1504674900247-0877df9cc836')",
          }}>
          <div className="max-w-4xl mx-auto text-center text-white">
            <h2 className="text-3xl font-bold">
              Des plats parfaits pour toutes les occasions
            </h2>

            <p className="mt-6 text-gray-600 text-white">
              Des plats délicieux, préparés avec soin à partir d'ingrédients frais et de qualité.
              Parfaits pour les fêtes, les mariages ou toute autre célébration 
              magnifiquement présentés pour impressionner tous vos invités.
            </p>
          </div>
        </section>

        {/* FULL WIDTH SCROLLING BUTTON */}
<section className="w-full overflow-hidden bg-red-600">
  <button className="w-full py-4 text-black font-semibold text-lg relative overflow-hidden">
    
    <div className="text-white whitespace-nowrap animate-marquee">
      🍕 — Ingrédients frais — Livraison rapide — Réservez votre table dès maintenant — Offres spéciales — 🍕
    </div>

  </button>
</section>

       {/* TESTIMONIALS */}
<section className="bg-gray-100 px-6 py-16">
  <h2 className="text-center text-3xl font-bold">
    Avis clients
  </h2>

  {/*
    Nouveau tableau avec image + nom + texte
  */}
  {(() => {
    const testimonials = [
      {
        name: "Sophia Martinez",
        text: "J'ai visité beaucoup d'endroits, mais celui-ci m'a particulièrement marqué.",
        image: "https://randomuser.me/api/portraits/women/44.jpg"
      },
      {
        name: "James Wilson",
        text: "Dès l'instant où nous sommes entrés, tout nous a paru parfait.",
        image: "https://randomuser.me/api/portraits/men/32.jpg"
      },
      {
        name: "Emily Johnson",
        text: "J'ai tout adoré ! Un véritable joyau caché.",
        image: "https://randomuser.me/api/portraits/women/68.jpg"
      }
    ];

    return (
      <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((person, idx) => (
          <div
            key={idx}
            className="bg-white p-8 rounded-2xl shadow-sm text-center hover:shadow-lg transition duration-300"
          >
            <img
              src={person.image}
              alt={person.name}
              className="w-20 h-20 mx-auto rounded-full object-cover"
            />

            <p className="mt-6 italic text-gray-700">
              “{person.text}”
            </p>

            <p className="mt-4 font-semibold text-gray-900">
              {person.name}
            </p>
          </div>
        ))}
      </div>
    );
  })()}
</section>

        {/* CONTACT */}
        <section className="px-6 py-16 text-center">
          <h2 className="text-3xl font-bold">We are located at</h2>
          <p className="mt-4 text-gray-600">
           123 Rue de la Gastronomie - 75000 Paris
          </p>
          <p className="mt-2 text-gray-600">Phone: +33 0 00 00 00 00</p>
        </section>

      </main>

      <Footer />
    </>
  );
}

export default App;