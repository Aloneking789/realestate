import Link from "next/link"
import { MapPin, Calendar, TrendingUp } from "lucide-react"
import { Button } from "@/components/ui/button"

const ongoingProjects = [
  {
    id: 1,
    name: "Emerald Heights Phase 2",
    location: "Sector 62, Noida",
    progress: 65,
    completion: "Dec 2025",
    price: "Starting ₹85 Lakhs",
    units: "240 Units",
    type: "Residential",
    img: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80",
    updates: ["Foundation work complete", "3rd floor structure complete", "Amenities development started"],
  },
  {
    id: 2,
    name: "Green Meadows Tower B",
    location: "Faridabad, Haryana",
    progress: 40,
    completion: "Mar 2026",
    price: "Starting ₹45 Lakhs",
    units: "180 Units",
    type: "Residential",
    img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80",
    updates: ["RERA approved", "Piling work in progress", "Sales office open"],
  },
  {
    id: 3,
    name: "Tech Nexus Commercial Hub",
    location: "HITEC City, Hyderabad",
    progress: 80,
    completion: "Sep 2025",
    price: "Starting ₹90 Lakhs",
    units: "120 Offices",
    type: "Commercial",
    img: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
    updates: ["Structure complete", "Interior fit-out started", "Handover Q3 2025"],
  },
]

export default function OngoingProjectsPage() {
  return (
    <main className="pt-[104px]">
      <section
        className="relative h-72 bg-cover bg-center flex items-center"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1600&q=80')" }}
      >
        <div className="absolute inset-0 bg-gray-900/70" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 text-white">
          <p className="text-orange-400 uppercase tracking-widest text-sm font-semibold mb-2">In Progress</p>
          <h1 className="text-4xl md:text-5xl font-bold">Ongoing Projects</h1>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20 space-y-12">
        {ongoingProjects.map((p) => (
          <div key={p.id} className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden grid md:grid-cols-2">
            <img src={p.img} alt={p.name} className="w-full h-72 md:h-full object-cover" />
            <div className="p-8">
              <span className="text-xs font-semibold bg-blue-100 text-blue-700 px-3 py-1 rounded-full">{p.type}</span>
              <h2 className="text-2xl font-bold text-gray-900 mt-3 mb-1">{p.name}</h2>
              <p className="text-gray-500 text-sm flex items-center gap-1 mb-4"><MapPin className="w-4 h-4" />{p.location}</p>

              {/* Progress */}
              <div className="mb-5">
                <div className="flex justify-between text-sm mb-1.5">
                  <span className="text-gray-600 font-medium">Construction Progress</span>
                  <span className="text-orange-500 font-bold">{p.progress}%</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2.5">
                  <div className="bg-orange-500 h-2.5 rounded-full" style={{ width: `${p.progress}%` }} />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 mb-6 text-sm">
                <div className="text-center bg-gray-50 rounded-xl p-3">
                  <Calendar className="w-4 h-4 text-orange-500 mx-auto mb-1" />
                  <p className="font-semibold text-gray-900 text-xs">{p.completion}</p>
                  <p className="text-gray-400 text-xs">Completion</p>
                </div>
                <div className="text-center bg-gray-50 rounded-xl p-3">
                  <TrendingUp className="w-4 h-4 text-orange-500 mx-auto mb-1" />
                  <p className="font-semibold text-gray-900 text-xs">{p.units}</p>
                  <p className="text-gray-400 text-xs">Total Units</p>
                </div>
                <div className="text-center bg-gray-50 rounded-xl p-3">
                  <p className="font-bold text-orange-500 text-xs">{p.price}</p>
                  <p className="text-gray-400 text-xs mt-1">Pricing</p>
                </div>
              </div>

              <h4 className="font-semibold text-gray-900 text-sm mb-2">Recent Updates</h4>
              <ul className="space-y-1 mb-6">
                {p.updates.map((u) => (
                  <li key={u} className="flex items-center gap-2 text-sm text-gray-600">
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-500 shrink-0" />{u}
                  </li>
                ))}
              </ul>

              <div className="flex gap-3">
                <Link href={`/properties/${p.id}`}><Button className="bg-orange-500 hover:bg-orange-600 text-white">View Details</Button></Link>
                <Link href="/inquiry"><Button variant="outline" className="border-orange-500 text-orange-500">Book Now</Button></Link>
              </div>
            </div>
          </div>
        ))}
      </section>
    </main>
  )
}
