"use client"

import { useState } from "react"
import Link from "next/link"
import { MapPin, Search, SlidersHorizontal, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"

const allProperties = [
  { id: 1, name: "Emerald Heights", location: "Sector 62, Noida", price: "₹85 Lakhs", type: "Apartment", beds: "3 BHK", area: "1500 sqft", status: "Ongoing", img: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600&q=80" },
  { id: 2, name: "Royal Business Park", location: "Cyber City, Gurgaon", price: "₹1.2 Cr", type: "Commercial", beds: "Office", area: "2000 sqft", status: "Ready to Move", img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&q=80" },
  { id: 3, name: "Serene Valley Villas", location: "Dwarka Expressway", price: "₹2.5 Cr", type: "Villa", beds: "4 BHK", area: "3500 sqft", status: "New Launch", img: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&q=80" },
  { id: 4, name: "Green Meadows", location: "Faridabad, Haryana", price: "₹45 Lakhs", type: "Apartment", beds: "2 BHK", area: "900 sqft", status: "Ongoing", img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&q=80" },
  { id: 5, name: "Sky Towers", location: "Powai, Mumbai", price: "₹1.8 Cr", type: "Apartment", beds: "3 BHK", area: "2200 sqft", status: "Completed", img: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=600&q=80" },
  { id: 6, name: "Heritage Residency", location: "Bandra West, Mumbai", price: "₹3.5 Cr", type: "Villa", beds: "5 BHK", area: "4000 sqft", status: "New Launch", img: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=600&q=80" },
  { id: 7, name: "Sunrise Apartments", location: "Whitefield, Bangalore", price: "₹70 Lakhs", type: "Apartment", beds: "2 BHK", area: "1100 sqft", status: "Ready to Move", img: "https://images.unsplash.com/photo-1549517045-bc93de744cc3?w=600&q=80" },
  { id: 8, name: "Tech Park Offices", location: "HITEC City, Hyderabad", price: "₹90 Lakhs", type: "Commercial", beds: "Office", area: "1500 sqft", status: "Ongoing", img: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&q=80" },
  { id: 9, name: "Lakeview Heights", location: "OMR, Chennai", price: "₹55 Lakhs", type: "Apartment", beds: "2 BHK", area: "1050 sqft", status: "New Launch", img: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=600&q=80" },
]

const types = ["All", "Apartment", "Villa", "Commercial"]
const statuses = ["All", "Ongoing", "Ready to Move", "New Launch", "Completed"]
const statusColor: Record<string, string> = {
  "Ongoing": "bg-blue-100 text-blue-700",
  "Ready to Move": "bg-green-100 text-green-700",
  "New Launch": "bg-orange-100 text-orange-700",
  "Completed": "bg-gray-100 text-gray-700",
}

export default function PropertiesPage() {
  const [search, setSearch] = useState("")
  const [type, setType] = useState("All")
  const [status, setStatus] = useState("All")
  const [showFilters, setShowFilters] = useState(false)

  const filtered = allProperties.filter((p) => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.location.toLowerCase().includes(search.toLowerCase())
    const matchType = type === "All" || p.type === type
    const matchStatus = status === "All" || p.status === status
    return matchSearch && matchType && matchStatus
  })

  return (
    <main className="pt-[104px] min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-white border-b border-gray-100 px-4 sm:px-6 py-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">Browse Properties</h1>
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="flex-1 flex items-center gap-2 border border-gray-200 rounded-xl px-4 py-2.5 bg-white">
              <Search className="w-4 h-4 text-gray-400 shrink-0" />
              <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by name or location" className="border-0 shadow-none p-0 h-auto focus-visible:ring-0 text-sm" />
            </div>
            <Button variant="outline" className="flex items-center gap-2 border-gray-200" onClick={() => setShowFilters(!showFilters)}>
              <SlidersHorizontal className="w-4 h-4" /> Filters
            </Button>
          </div>

          {showFilters && (
            <div className="mt-4 flex flex-wrap gap-4">
              <div>
                <p className="text-xs font-semibold text-gray-500 uppercase mb-2">Property Type</p>
                <div className="flex gap-2 flex-wrap">
                  {types.map((t) => (
                    <button key={t} onClick={() => setType(t)} className={`px-4 py-1.5 rounded-full text-sm font-medium border transition ${type === t ? "bg-orange-500 text-white border-orange-500" : "border-gray-200 text-gray-600 hover:border-orange-500"}`}>
                      {t}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-xs font-semibold text-gray-500 uppercase mb-2">Status</p>
                <div className="flex gap-2 flex-wrap">
                  {statuses.map((s) => (
                    <button key={s} onClick={() => setStatus(s)} className={`px-4 py-1.5 rounded-full text-sm font-medium border transition ${status === s ? "bg-orange-500 text-white border-orange-500" : "border-gray-200 text-gray-600 hover:border-orange-500"}`}>
                      {s}
                    </button>
                  ))}
                </div>
              </div>
              {(type !== "All" || status !== "All") && (
                <button onClick={() => { setType("All"); setStatus("All") }} className="flex items-center gap-1 text-sm text-red-500 hover:underline self-end">
                  <X className="w-3.5 h-3.5" /> Clear Filters
                </button>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Results */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <p className="text-gray-500 text-sm mb-6">{filtered.length} properties found</p>
        {filtered.length === 0 ? (
          <div className="text-center py-20 text-gray-400">No properties match your filters.</div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((p) => (
              <Card key={p.id} className="overflow-hidden card-hover border border-gray-100 rounded-2xl shadow-sm">
                <div className="relative">
                  <img src={p.img} alt={p.name} className="w-full h-52 object-cover" />
                  <span className={`absolute top-3 left-3 text-xs font-semibold px-3 py-1 rounded-full ${statusColor[p.status]}`}>{p.status}</span>
                  <span className="absolute top-3 right-3 text-xs font-semibold px-3 py-1 rounded-full bg-white/90 text-gray-700">{p.type}</span>
                </div>
                <CardContent className="p-5">
                  <h3 className="text-lg font-bold text-gray-900">{p.name}</h3>
                  <p className="text-gray-500 text-sm flex items-center gap-1 mt-1"><MapPin className="w-3.5 h-3.5" />{p.location}</p>
                  <div className="flex items-center gap-3 mt-3 text-sm text-gray-600">
                    <span>{p.beds}</span><span>·</span><span>{p.area}</span>
                  </div>
                  <div className="flex items-center justify-between mt-4">
                    <p className="text-orange-500 font-bold">{p.price}</p>
                    <Link href={`/properties/${p.id}`}>
                      <Button size="sm" variant="outline" className="border-orange-500 text-orange-500 hover:bg-orange-50 text-xs">View Details</Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </section>
    </main>
  )
}
