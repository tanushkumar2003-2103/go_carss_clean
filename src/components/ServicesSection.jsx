import React, { useState } from "react";

const categories = [
  { id: "all", label: "All Services", count: 8, icon: "✨" },
  { id: "exterior", label: "Exterior", count: 4, icon: "🚗" },
  { id: "interior", label: "Interior", count: 2, icon: "🧼" },
  { id: "premium", label: "Premium", count: 2, icon: "⭐" },
];

const allServices = [
  {
    title: "Premium Foam Wash",
    price: "₹499",
    time: "45-60 min",
    image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1000",
    tag: "MOST POPULAR",
    category: "exterior",
    features: [
      "Rich Foam Application",
      "Exterior Polish",
      "Tire & Wheel Cleaning",
      "Windows Cleaning",
    ],
  },
  {
    title: "Touchless Laser Wash",
    price: "₹599",
    time: "30-45 min",
    image:
      "https://images.unsplash.com/photo-1502877338535-766e1452684a?q=80&w=1000",
    tag: "ADVANCED TECH",
    category: "premium",
    features: [
      "Laser-guided Cleaning",
      "Paint Protection",
      "High-pressure Wash",
      "Spot-free Rinse",
    ],
  },
  {
    title: "Interior Deep Clean",
    price: "₹799",
    time: "60-75 min",
    image:
      "https://images.unsplash.com/photo-1493238792000-8113da705763?q=80&w=1000",
    tag: "BEST SELLER",
    category: "interior",
    features: [
      "Deep Vacuuming",
      "Leather Conditioning",
      "Fabric Shampoo",
      "Dashboard Polish",
    ],
  },
  {
    title: "Premium Foam Wash",
    price: "₹499",
    time: "45-60 min",
    image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1000",
    tag: "MOST POPULAR",
    category: "exterior",
    features: [
      "Rich Foam Application",
      "Exterior Polish",
      "Tire & Wheel Cleaning",
      "Windows Cleaning",
    ],
  },
   {
    title: "Touchless Laser Wash",
    price: "₹599",
    time: "30-45 min",
    image:
      "https://images.unsplash.com/photo-1502877338535-766e1452684a?q=80&w=1000",
    tag: "ADVANCED TECH",
    category: "premium",
    features: [
      "Laser-guided Cleaning",
      "Paint Protection",
      "High-pressure Wash",
      "Spot-free Rinse",
    ],
  },
   {
    title: "Interior Deep Clean",
    price: "₹799",
    time: "60-75 min",
    image:
      "https://images.unsplash.com/photo-1493238792000-8113da705763?q=80&w=1000",
    tag: "BEST SELLER",
    category: "interior",
    features: [
      "Deep Vacuuming",
      "Leather Conditioning",
      "Fabric Shampoo",
      "Dashboard Polish",
    ],
  },
   {
    title: "Touchless Laser Wash",
    price: "₹599",
    time: "30-45 min",
    image:
      "https://images.unsplash.com/photo-1502877338535-766e1452684a?q=80&w=1000",
    tag: "ADVANCED TECH",
    category: "premium",
    features: [
      "Laser-guided Cleaning",
      "Paint Protection",
      "High-pressure Wash",
      "Spot-free Rinse",
    ],
  },
  {
    title: "Interior Deep Clean",
    price: "₹799",
    time: "60-75 min",
    image:
      "https://images.unsplash.com/photo-1493238792000-8113da705763?q=80&w=1000",
    tag: "BEST SELLER",
    category: "interior",
    features: [
      "Deep Vacuuming",
      "Leather Conditioning",
      "Fabric Shampoo",
      "Dashboard Polish",
    ],
  },

];

export default function ServicesSection() {
  const [activeCategory, setActiveCategory] = useState("all");

  const filtered =
    activeCategory === "all"
      ? allServices
      : allServices.filter((s) => s.category === activeCategory);

  return (
    <div className="w-full pt-32 pb-16 bg-gray-50 flex flex-col items-center select-none">
      {/* Heading */}
      <h2 className="text-4xl font-bold text-center mb-3">
        Our <span className="text-yellow-500">Premium</span> Services
      </h2>
      <p className="text-gray-600 text-center max-w-xl mb-10">
        Choose from our range of professional car cleaning services.
      </p>

      {/* Category Filters */}
      <div className="flex gap-4 mb-10 flex-wrap justify-center">
        {categories.map((c) => (
          <button
            key={c.id}
            onClick={() => setActiveCategory(c.id)}
            className={`
              px-5 py-3 rounded-xl flex items-center gap-2 shadow-sm border
              transition-all duration-300 text-sm font-semibold
              ${activeCategory === c.id
                ? "bg-yellow-500 text-white border-yellow-500 scale-105"
                : "bg-white text-gray-700 hover:shadow-md hover:scale-105"}
            `}
          >
            <span>{c.icon}</span>
            {c.label}
            <span className="bg-gray-200 text-gray-800 px-2 py-0.5 text-xs rounded-md">
              {c.count}
            </span>
          </button>
        ))}
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-6 lg:px-16 w-full max-w-7xl transition-all duration-500">
        {filtered.map((service, index) => (
          <div
            key={index}
            className="relative bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-200
              transition-all duration-300 transform hover:scale-[1.04]
              hover:border-yellow-500 hover:shadow-[0_0_20px_rgba(255,215,0,0.5)]"
          >
            {/* Floating Icon */}
            <div className="absolute -top-4 -right-4 bg-yellow-500 text-white w-12 h-12 flex items-center justify-center rounded-full shadow-lg animate-bounce">
              🚗
            </div>

            {/* Image */}
            <div className="relative">
              <img
                src={service.image}
                alt={service.title}
                className="w-full h-52 object-cover"
              />

              {/* Tag */}
              <div className="absolute top-3 left-3 bg-yellow-500 text-white px-3 py-1 text-xs font-bold rounded-md shadow-md">
                {service.tag}
              </div>

              {/* Price */}
              <div className="absolute bottom-3 right-3 bg-black/70 text-white px-3 py-1 rounded-md text-sm font-semibold">
                {service.price}
              </div>
            </div>

            {/* Details */}
            <div className="p-5">
              <div className="flex items-center gap-2 text-gray-600 text-sm mb-3">
                <span className="text-lg">⏱</span> {service.time}
              </div>

              <h3 className="text-xl font-semibold mb-2">{service.title}</h3>

              <ul className="text-gray-600 text-sm space-y-1 mb-5">
                {service.features.map((f, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-yellow-500 mt-[2px]">•</span> {f}
                  </li>
                ))}
              </ul>

              <div className="flex justify-between items-center">
                <button className="px-5 py-2 rounded-lg bg-gray-900 text-white text-sm font-semibold transition-all duration-300 hover:bg-black">
                  View Details
                </button>

                <button className="px-5 py-2 rounded-lg bg-yellow-500 text-white text-sm font-semibold transition-all duration-300 hover:bg-yellow-600">
                  Book Now
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}