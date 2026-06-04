import Link from "next/link"
import { Home, Building2, TrendingUp, Shield, Award, Clock, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const services = [
  {
    icon: Home,
    title: "Residential Properties",
    desc: "Browse a wide range of apartments, villas, independent houses, and plots. From affordable housing to luxury residences, we cover every segment.",
    features: ["2BHK / 3BHK Apartments", "Independent Villas", "Gated Communities", "Affordable Housing", "Luxury Residences"],
  },
  {
    icon: Building2,
    title: "Commercial Properties",
    desc: "Find the perfect office space, retail shop, showroom, or warehouse for your business. All properties are legally verified and ready to occupy.",
    features: ["Office Spaces", "Retail Shops", "Showrooms", "Warehouses", "Co-working Spaces"],
  },
  {
    icon: TrendingUp,
    title: "Property Consulting",
    desc: "Expert investment advice to maximize your returns. We analyze market trends, location potential, and builder credentials before recommending.",
    features: ["Market Analysis", "Investment Planning", "Portfolio Advisory", "ROI Projections", "Site Visits"],
  },
  {
    icon: Clock,
    title: "Property Management",
    desc: "We manage your property on your behalf — tenant sourcing, rent collection, maintenance, and legal compliance.",
    features: ["Tenant Management", "Rent Collection", "Maintenance Services", "Legal Compliance", "Annual Reports"],
  },
  {
    icon: Shield,
    title: "Legal Assistance",
    desc: "Complete legal support including title verification, sale deed drafting, registration assistance, and RERA compliance.",
    features: ["Title Verification", "Sale Deed Drafting", "Registration Support", "RERA Compliance", "Due Diligence"],
  },
  {
    icon: Award,
    title: "Construction Services",
    desc: "End-to-end construction and renovation services for residential and commercial properties with quality assurance.",
    features: ["New Construction", "Renovation & Interiors", "Structural Assessment", "Vastu Consultation", "Project Supervision"],
  },
]

export default function ServicesPage() {
  return (
    <main className="pt-[104px]">
      {/* Hero */}
      <section
        className="relative h-72 bg-cover bg-center flex items-center"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1600&q=80')" }}
      >
        <div className="absolute inset-0 bg-gray-900/70" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 text-white">
          <p className="text-orange-400 uppercase tracking-widest text-sm font-semibold mb-2">What We Offer</p>
          <h1 className="text-4xl md:text-5xl font-bold">Our Services</h1>
        </div>
      </section>

      {/* Services Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map(({ icon: Icon, title, desc, features }) => (
            <div key={title} className="bg-white border border-gray-100 rounded-2xl p-8 shadow-sm card-hover">
              <div className="w-14 h-14 bg-orange-50 rounded-2xl flex items-center justify-center mb-5">
                <Icon className="w-7 h-7 text-orange-500" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-5">{desc}</p>
              <ul className="space-y-1.5">
                {features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-gray-600">
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-500 shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <Link href="/contact" className="flex items-center gap-1 text-orange-500 text-sm font-semibold mt-6 hover:underline">
                Enquire Now <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-orange-500 py-16 px-4 sm:px-6 text-center text-white">
        <h2 className="text-3xl font-bold mb-3">Need a Customised Solution?</h2>
        <p className="text-orange-100 mb-8">Talk to our experts and get tailored real estate advice for your specific needs.</p>
        <Link href="/contact">
          <Button size="lg" className="bg-white text-orange-500 hover:bg-orange-50 font-bold px-8">Contact Us Today</Button>
        </Link>
      </section>
    </main>
  )
}
