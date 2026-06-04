"use client"

import { useState } from "react"
import Link from "next/link"
import { Search, MapPin, Building2, Home, TrendingUp, Shield, Star, ArrowRight, Phone, ChevronRight, CheckCircle2, Users, Award, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"

const searchTabs = ["Buy", "Rent", "Commercial", "New Projects"]

const stats = [
  { value: "10K+", label: "Properties Listed", icon: Building2 },
  { value: "5K+", label: "Happy Clients", icon: Users },
  { value: "50+", label: "Cities Covered", icon: MapPin },
  { value: "15+", label: "Years Experience", icon: Award },
]

const featuredProjects = [
  {
    id: 1,
    name: "Emerald Heights",
    location: "Sector 62, Noida",
    price: "Starting ₹85 Lakhs",
    type: "Residential",
    beds: "2/3 BHK",
    area: "1200–1800 sqft",
    status: "Ongoing",
    img: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600&q=80",
  },
  {
    id: 2,
    name: "Royal Business Park",
    location: "Cyber City, Gurgaon",
    price: "Starting ₹1.2 Cr",
    type: "Commercial",
    beds: "Office Space",
    area: "500–5000 sqft",
    status: "Ready to Move",
    img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&q=80",
  },
  {
    id: 3,
    name: "Serene Valley Villas",
    location: "Dwarka Expressway, Gurgaon",
    price: "Starting ₹2.5 Cr",
    type: "Villa",
    beds: "4 BHK",
    area: "3500+ sqft",
    status: "New Launch",
    img: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&q=80",
  },
  {
    id: 4,
    name: "Green Meadows",
    location: "Faridabad, Haryana",
    price: "Starting ₹45 Lakhs",
    type: "Apartment",
    beds: "1/2 BHK",
    area: "650–1100 sqft",
    status: "Ongoing",
    img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&q=80",
  },
  {
    id: 5,
    name: "Sky Towers",
    location: "Powai, Mumbai",
    price: "Starting ₹1.8 Cr",
    type: "Residential",
    beds: "3/4 BHK",
    area: "2200–3100 sqft",
    status: "Completed",
    img: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=600&q=80",
  },
  {
    id: 6,
    name: "Heritage Residency",
    location: "Bandra West, Mumbai",
    price: "Starting ₹3.5 Cr",
    type: "Luxury",
    beds: "4/5 BHK",
    area: "4000+ sqft",
    status: "New Launch",
    img: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=600&q=80",
  },
]

const services = [
  { icon: Home, title: "Residential Properties", desc: "Find your perfect home among thousands of verified apartments, villas, and independent houses." },
  { icon: Building2, title: "Commercial Properties", desc: "Office spaces, retail shops, and warehouses for your business needs." },
  { icon: TrendingUp, title: "Property Investment", desc: "Expert guidance on high-ROI investment opportunities across India." },
  { icon: Shield, title: "Legal Assistance", desc: "Complete legal support for documentation, registration, and due diligence." },
  { icon: Award, title: "Home Loans", desc: "Easy loan processing with top banks at competitive interest rates." },
  { icon: Clock, title: "Property Management", desc: "End-to-end property management solutions for landlords and investors." },
]

const whyChooseUs = [
  "10,000+ Verified Listings",
  "Transparent Pricing",
  "Expert Consultants",
  "Trusted Developers",
  "Easy Documentation",
  "End-to-End Support",
  "24/7 Customer Support",
  "Zero Brokerage on Select Projects",
  "EMI Calculator & Loan Assistance",
]

const testimonials = [
  {
    name: "Rahul Sharma",
    city: "Noida",
    review: "Excellent service and professional guidance throughout our home-buying journey. Found our dream 3BHK within our budget!",
    rating: 5,
    img: "https://i.pravatar.cc/80?img=11",
  },
  {
    name: "Priya Mehta",
    city: "Gurgaon",
    review: "The team helped us with everything from property search to loan assistance. Highly transparent process.",
    rating: 5,
    img: "https://i.pravatar.cc/80?img=5",
  },
  {
    name: "Amit Verma",
    city: "Mumbai",
    review: "Invested in a commercial property through PropIndia. Great ROI and completely smooth transaction experience.",
    rating: 5,
    img: "https://i.pravatar.cc/80?img=3",
  },
]

const cities = [
  { name: "Delhi NCR", count: "2.4K+ properties", img: "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=400&q=80" },
  { name: "Mumbai", count: "3.1K+ properties", img: "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=400&q=80" },
  { name: "Bangalore", count: "1.8K+ properties", img: "https://images.unsplash.com/photo-1596176530529-78163a4f7af2?w=400&q=80" },
  { name: "Hyderabad", count: "1.2K+ properties", img: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=400&q=80" },
  { name: "Pune", count: "980+ properties", img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80" },
  { name: "Chennai", count: "750+ properties", img: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=400&q=80" },
]

const statusColor: Record<string, string> = {
  "Ongoing": "bg-blue-100 text-blue-700",
  "Ready to Move": "bg-green-100 text-green-700",
  "New Launch": "bg-orange-100 text-orange-700",
  "Completed": "bg-gray-100 text-gray-700",
}

export default function HomePage() {
  const [activeTab, setActiveTab] = useState("Buy")
  const [search, setSearch] = useState("")

  return (
    <main className="pt-[104px]">

      {/* ── HERO ── */}
      <section
        className="relative min-h-[580px] bg-cover bg-center flex items-center"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1600&q=80')" }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900/85 via-gray-900/60 to-transparent" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-20 w-full">
          <div className="max-w-3xl">
            <p className="text-orange-400 font-semibold text-sm uppercase tracking-widest mb-3">India's #1 Real Estate Platform</p>
            <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight mb-4">
              Find Your Perfect <br />
              <span className="text-orange-400">Dream Property</span>
            </h1>
            <p className="text-gray-300 text-lg mb-8">
              Discover 10,000+ verified residential and commercial properties across 50+ cities.
            </p>

            {/* Search Box */}
            <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
              {/* Tabs */}
              <div className="flex border-b border-gray-100">
                {searchTabs.map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-6 py-3.5 text-sm font-semibold transition-colors ${
                      activeTab === tab
                        ? "text-orange-500 border-b-2 border-orange-500 bg-orange-50"
                        : "text-gray-600 hover:text-orange-500"
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              {/* Search inputs */}
              <div className="flex flex-col sm:flex-row gap-0 p-3">
                <div className="flex-1 flex items-center gap-2 border border-gray-200 rounded-xl px-4 py-2 mr-0 sm:mr-2">
                  <MapPin className="w-4 h-4 text-gray-400 shrink-0" />
                  <Input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search by city, locality, or project name"
                    className="border-0 shadow-none p-0 h-auto focus-visible:ring-0 text-sm"
                  />
                </div>
                <select className="border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-700 mr-0 sm:mr-2 focus:outline-none focus:ring-2 focus:ring-orange-500">
                  <option>Property Type</option>
                  <option>Apartment</option>
                  <option>Villa</option>
                  <option>Plot</option>
                  <option>Commercial</option>
                  <option>Office</option>
                </select>
                <select className="border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-700 mr-0 sm:mr-2 focus:outline-none focus:ring-2 focus:ring-orange-500">
                  <option>Budget</option>
                  <option>Under ₹50L</option>
                  <option>₹50L – ₹1Cr</option>
                  <option>₹1Cr – ₹2Cr</option>
                  <option>Above ₹2Cr</option>
                </select>
                <Link href="/properties">
                  <Button className="bg-orange-500 hover:bg-orange-600 text-white rounded-xl h-full px-6 gap-2 w-full sm:w-auto">
                    <Search className="w-4 h-4" /> Search
                  </Button>
                </Link>
              </div>
            </div>

            <p className="text-gray-400 text-sm mt-4">
              Popular: <span className="text-gray-200">Delhi NCR · Mumbai · Bangalore · Hyderabad</span>
            </p>
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <section className="bg-orange-500 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center text-white">
            {stats.map(({ value, label, icon: Icon }) => (
              <div key={label} className="flex flex-col items-center gap-2">
                <Icon className="w-7 h-7 opacity-80" />
                <p className="text-3xl font-bold">{value}</p>
                <p className="text-orange-100 text-sm">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURED PROJECTS ── */}
      <section className="py-20 px-4 sm:px-6 max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-orange-500 font-semibold text-sm uppercase tracking-widest mb-2">Hand-Picked For You</p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Featured Properties</h2>
          </div>
          <Link href="/properties" className="hidden sm:flex items-center gap-1 text-orange-500 font-semibold hover:underline text-sm">
            View All <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProjects.map((p) => (
            <Card key={p.id} className="overflow-hidden card-hover border border-gray-100 rounded-2xl shadow-sm">
              <div className="relative">
                <img src={p.img} alt={p.name} className="w-full h-52 object-cover" />
                <span className={`absolute top-3 left-3 text-xs font-semibold px-3 py-1 rounded-full ${statusColor[p.status]}`}>
                  {p.status}
                </span>
                <span className="absolute top-3 right-3 text-xs font-semibold px-3 py-1 rounded-full bg-white/90 text-gray-700">
                  {p.type}
                </span>
              </div>
              <CardContent className="p-5">
                <h3 className="text-lg font-bold text-gray-900">{p.name}</h3>
                <p className="text-gray-500 text-sm flex items-center gap-1 mt-1">
                  <MapPin className="w-3.5 h-3.5" /> {p.location}
                </p>
                <div className="flex items-center gap-3 mt-3 text-sm text-gray-600">
                  <span>{p.beds}</span>
                  <span>·</span>
                  <span>{p.area}</span>
                </div>
                <div className="flex items-center justify-between mt-4">
                  <p className="text-orange-500 font-bold text-base">{p.price}</p>
                  <Link href={`/properties/${p.id}`}>
                    <Button size="sm" variant="outline" className="border-orange-500 text-orange-500 hover:bg-orange-50 text-xs">
                      View Details
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-10 sm:hidden">
          <Link href="/properties">
            <Button variant="outline" className="border-orange-500 text-orange-500">View All Properties</Button>
          </Link>
        </div>
      </section>

      {/* ── EXPLORE BY CITY ── */}
      <section className="bg-gray-50 py-20 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-orange-500 font-semibold text-sm uppercase tracking-widest mb-2">Browse By Location</p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Explore Top Cities</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {cities.map((city) => (
              <Link
                key={city.name}
                href={`/properties?city=${city.name}`}
                className="relative group overflow-hidden rounded-2xl aspect-square card-hover"
              >
                <img src={city.img} alt={city.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute bottom-0 left-0 p-3 text-white">
                  <p className="font-bold text-sm">{city.name}</p>
                  <p className="text-xs text-gray-300">{city.count}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section className="py-20 px-4 sm:px-6 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-orange-500 font-semibold text-sm uppercase tracking-widest mb-2">What We Offer</p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Our Services</h2>
          <p className="text-gray-500 mt-3 max-w-xl mx-auto">Professional real estate solutions for buyers, sellers, and investors.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="group border border-gray-100 rounded-2xl p-8 hover:border-orange-200 hover:shadow-lg transition-all duration-300 bg-white card-hover">
              <div className="w-14 h-14 bg-orange-50 rounded-2xl flex items-center justify-center mb-5 group-hover:bg-orange-500 transition-colors duration-300">
                <Icon className="w-7 h-7 text-orange-500 group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">{title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
              <Link href="/services" className="flex items-center gap-1 text-orange-500 text-sm font-semibold mt-4 hover:underline">
                Learn More <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* ── ABOUT STRIP ── */}
      <section className="bg-gray-900 py-20 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <img
            src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800&q=80"
            alt="Our team"
            className="rounded-3xl object-cover h-80 w-full"
          />
          <div className="text-white">
            <p className="text-orange-400 font-semibold text-sm uppercase tracking-widest mb-3">Who We Are</p>
            <h2 className="text-3xl md:text-4xl font-bold mb-5">Trusted Real Estate Partner Since 2009</h2>
            <p className="text-gray-300 leading-relaxed mb-6">
              PropIndia is a leading real estate consultancy helping homebuyers, investors, and commercial clients navigate the property market with complete transparency, professional guidance, and end-to-end support.
            </p>
            <Link href="/about">
              <Button className="bg-orange-500 hover:bg-orange-600 text-white gap-2">
                Know More About Us <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ── WHY CHOOSE US ── */}
      <section className="py-20 px-4 sm:px-6 bg-orange-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-orange-500 font-semibold text-sm uppercase tracking-widest mb-2">Our Advantages</p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Why Choose PropIndia</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {whyChooseUs.map((item) => (
              <div key={item} className="flex items-center gap-3 bg-white rounded-xl px-5 py-4 shadow-sm border border-orange-100">
                <CheckCircle2 className="w-5 h-5 text-orange-500 shrink-0" />
                <span className="text-gray-700 font-medium text-sm">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="py-20 px-4 sm:px-6 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-orange-500 font-semibold text-sm uppercase tracking-widest mb-2">Client Stories</p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">What Our Clients Say</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div key={t.name} className="bg-white border border-gray-100 rounded-2xl p-8 shadow-sm card-hover">
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-orange-400 text-orange-400" />
                ))}
              </div>
              <p className="text-gray-600 italic text-sm leading-relaxed mb-6">"{t.review}"</p>
              <div className="flex items-center gap-3">
                <img src={t.img} alt={t.name} className="w-11 h-11 rounded-full object-cover" />
                <div>
                  <p className="font-bold text-gray-900 text-sm">{t.name}</p>
                  <p className="text-gray-400 text-xs">{t.city}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-10">
          <Link href="/testimonials">
            <Button variant="outline" className="border-orange-500 text-orange-500 hover:bg-orange-50">View All Reviews</Button>
          </Link>
        </div>
      </section>

      {/* ── CTA ── */}
      <section
        className="relative py-24 px-4 sm:px-6 bg-cover bg-center"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1600&q=80')" }}
      >
        <div className="absolute inset-0 bg-orange-500/90" />
        <div className="relative z-10 max-w-3xl mx-auto text-center text-white">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Ready to Find Your Dream Property?</h2>
          <p className="text-orange-100 text-lg mb-8">Browse thousands of verified properties. Our experts are ready to guide you.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/properties">
              <Button size="lg" className="bg-white text-orange-500 hover:bg-orange-50 font-bold px-8">
                Browse Properties
              </Button>
            </Link>
            <Link href="/contact">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 px-8 gap-2">
                <Phone className="w-4 h-4" /> Talk to Expert
              </Button>
            </Link>
          </div>
        </div>
      </section>

    </main>
  )
}
