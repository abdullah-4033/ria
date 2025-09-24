'use client';
import React from 'react';

const HomePage = () => {
  return (
    <main className="min-h-screen bg-white text-gray-900 px-6 py-12">
      {/* Hero Section */}
      <section className="max-w-5xl mx-auto text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold text-amber-700 mb-4">
          Welcome to BenchCraft 🪑
        </h1>
        <p className="text-lg md:text-xl mb-6">
          Durable, stylish, and handcrafted benches for every space.
        </p>
        <p className="text-base md:text-lg text-gray-700">
          BenchCraft offers a wide selection of indoor and outdoor benches, designed for comfort, longevity, and modern living. Whether you're furnishing a park, school, office, or your home garden — our benches are built to last and impress.
        </p>
      </section>

      {/* Featured Benches */}
      <section className="mt-16 max-w-6xl mx-auto">
        <h2 className="text-3xl font-semibold text-center text-amber-600 mb-8">
          Featured Bench Collections
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-gray-100 rounded-xl p-6 shadow hover:shadow-lg transition duration-300">
            <h3 className="text-xl font-bold mb-2">Wooden Garden Bench</h3>
            <p className="text-gray-700 text-sm">
              Classic wooden bench made with teak wood — perfect for outdoor use.
            </p>
          </div>

          <div className="bg-gray-100 rounded-xl p-6 shadow hover:shadow-lg transition duration-300">
            <h3 className="text-xl font-bold mb-2">Modern Metal Bench</h3>
            <p className="text-gray-700 text-sm">
              Powder-coated metal bench — strong and weather-resistant.
            </p>
          </div>

          <div className="bg-gray-100 rounded-xl p-6 shadow hover:shadow-lg transition duration-300">
            <h3 className="text-xl font-bold mb-2">Indoor Upholstered Bench</h3>
            <p className="text-gray-700 text-sm">
              Soft-cushioned, elegant design — great for bedrooms or entryways.
            </p>
          </div>
        </div>
      </section>

      {/* About Company */}
      <section className="mt-20 max-w-4xl mx-auto text-center">
        <h2 className="text-3xl font-semibold mb-4 text-amber-700">
          About BenchCraft
        </h2>
        <p className="text-gray-700 text-base md:text-lg">
          Established in 2018, BenchCraft is a furniture brand focused on crafting high-quality benches for public and private spaces. Our products are designed with a blend of traditional craftsmanship and modern aesthetics. With durability, comfort, and design at our core — we aim to be the first choice for bench seating solutions in Pakistan and beyond.
        </p>
      </section>
    </main>
  );
};

export default HomePage;
