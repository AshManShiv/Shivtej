// src/pages/JerseyStore.js
import React from "react";

const categories = [
  {
    title: "World Cup Jerseys",
    description: "Official jerseys from top national teams.",
    image: "/images/worldcup.jpg", // replace with your jersey image
    button: "Shop Now",
  },
  {
    title: "Latest Jerseys",
    description: "Fresh arrivals from your favorite clubs.",
    image: "/images/latest.jpg",
    button: "Shop Now",
  },
  {
    title: "Full Sleeves Jerseys",
    description: "Stay warm and stylish on the pitch.",
    image: "/images/full.jpg",
    button: "Shop Now",
  },
  {
    title: "Clearance Sale",
    description: "Huge savings on jerseys, up to 50% off!",
    image: "/images/clearance.jpg",
    button: "Shop Now",
  },
];

export default function JerseyStore() {
  return (
    <div className="bg-gray-900 text-white min-h-screen">
      {/* Hero Section */}
      <header className="bg-gradient-to-r from-blue-900 to-orange-600 py-12 text-center">
        <h1 className="text-4xl font-bold mb-4">
          WELCOME TO OUR FOOTBALL JERSEY STORE
        </h1>
        <p className="text-lg">
          Your One-Stop Shop for Authentic Football Jerseys
        </p>
        <p className="text-lg">
          Get the Latest Kits from Top Clubs & National Teams!
        </p>
      </header>

      {/* Categories Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8 p-10">
        {categories.map((cat, idx) => (
          <div
            key={idx}
            className="bg-gray-800 rounded-lg shadow-lg overflow-hidden hover:scale-105 transform transition"
          >
            <img
              src={cat.image}
              alt={cat.title}
              className="w-full h-48 object-cover"
            />
            <div className="p-6">
              <h2 className="text-2xl font-semibold mb-2">{cat.title}</h2>
              <p className="mb-4">{cat.description}</p>
              <button className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded">
                {cat.button}
              </button>
            </div>
          </div>
        ))}
      </section>

      {/* Footer */}
      <footer className="bg-blue-900 text-center py-6 mt-10">
        <p className="text-sm">&copy; 2026 Football Jersey Store. All rights reserved.</p>
      </footer>
    </div>
  );
}
