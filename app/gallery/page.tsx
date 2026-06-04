"use client"

import { useState } from "react"

const categories = ["All", "Residential", "Commercial", "Amenities", "Construction"]

const images = [
  { id: 1, src: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80", cat: "Residential", title: "Luxury Apartment" },
  { id: 2, src: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80", cat: "Commercial", title: "Business Tower" },
  { id: 3, src: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80", cat: "Residential", title: "Villa Exterior" },
  { id: 4, src: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80", cat: "Residential", title: "Modern Home" },
  { id: 5, src: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80", cat: "Amenities", title: "Swimming Pool" },
  { id: 6, src: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80", cat: "Residential", title: "Heritage Villa" },
  { id: 7, src: "https://images.unsplash.com/photo-1549517045-bc93de744cc3?w=800&q=80", cat: "Amenities", title: "Club House" },
  { id: 8, src: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80", cat: "Commercial", title: "Office Interior" },
  { id: 9, src: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800&q=80", cat: "Residential", title: "Lakeview Tower" },
  { id: 10, src: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&q=80", cat: "Construction", title: "Under Construction" },
  { id: 11, src: "https://images.unsplash.com/photo-1560472355-536de3962603?w=800&q=80", cat: "Commercial", title: "Corp Office" },
  { id: 12, src: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800&q=80", cat: "Amenities", title: "Rooftop Garden" },
]

export default function GalleryPage() {
  const [active, setActive] = useState("All")
  const [lightbox, setLightbox] = useState<string | null>(null)

  const filtered = active === "All" ? images : images.filter((i) => i.cat === active)

  return (
    <main className="pt-[104px]">
      <section
        className="relative h-72 bg-cover bg-center flex items-center"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1600&q=80')" }}
      >
        <div className="absolute inset-0 bg-gray-900/70" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 text-white">
          <p className="text-orange-400 uppercase tracking-widest text-sm font-semibold mb-2">Visual Tour</p>
          <h1 className="text-4xl md:text-5xl font-bold">Gallery</h1>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        {/* Category Filter */}
        <div className="flex gap-3 flex-wrap mb-10 justify-center">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setActive(c)}
              className={`px-5 py-2 rounded-full text-sm font-medium border transition ${active === c ? "bg-orange-500 text-white border-orange-500" : "border-gray-200 text-gray-600 hover:border-orange-400 hover:text-orange-500"}`}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Image Grid */}
        <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
          {filtered.map((img) => (
            <div
              key={img.id}
              className="break-inside-avoid relative group cursor-pointer overflow-hidden rounded-2xl"
              onClick={() => setLightbox(img.src)}
            >
              <img src={img.src} alt={img.title} className="w-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-end p-4">
                <p className="text-white font-semibold text-sm opacity-0 group-hover:opacity-100 transition-opacity">{img.title}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <img src={lightbox} alt="Preview" className="max-h-[90vh] max-w-full rounded-2xl" />
        </div>
      )}
    </main>
  )
}
