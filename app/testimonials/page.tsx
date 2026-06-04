import { Star } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

const testimonials = [
  { name: "Rahul Sharma", city: "Noida", type: "Bought 3BHK", review: "Excellent service and professional guidance throughout our home-buying journey. Found our dream 3BHK within our budget. The team was transparent and supportive at every step.", rating: 5, img: "https://i.pravatar.cc/80?img=11" },
  { name: "Priya Mehta", city: "Gurgaon", type: "Invested in Villa", review: "The team helped us with everything from property search to loan assistance. Highly transparent process and great after-sales support.", rating: 5, img: "https://i.pravatar.cc/80?img=5" },
  { name: "Amit Verma", city: "Mumbai", type: "Commercial Office", review: "Invested in a commercial property through PropIndia. Great ROI and completely smooth transaction experience. Would highly recommend!", rating: 5, img: "https://i.pravatar.cc/80?img=3" },
  { name: "Neha Singh", city: "Bangalore", type: "Rented Apartment", review: "Found the perfect 2BHK in Whitefield within a week! The team understood my requirements perfectly and showed only relevant options.", rating: 4, img: "https://i.pravatar.cc/80?img=9" },
  { name: "Vikram Nair", city: "Hyderabad", type: "Bought Plot", review: "PropIndia helped me find a RERA-approved plot at the best price. Legal verification was thorough and the process was completely hassle-free.", rating: 5, img: "https://i.pravatar.cc/80?img=17" },
  { name: "Sunita Patel", city: "Pune", type: "2BHK Apartment", review: "As a first-time buyer, I was nervous. But the PropIndia team held my hand throughout — from site visit to registration. Truly professional.", rating: 5, img: "https://i.pravatar.cc/80?img=45" },
]

export default function TestimonialsPage() {
  return (
    <main className="pt-[104px]">
      <section
        className="relative h-72 bg-cover bg-center flex items-center"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=1600&q=80')" }}
      >
        <div className="absolute inset-0 bg-gray-900/70" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 text-white">
          <p className="text-orange-400 uppercase tracking-widest text-sm font-semibold mb-2">Client Stories</p>
          <h1 className="text-4xl md:text-5xl font-bold">What Our Clients Say</h1>
        </div>
      </section>

      {/* Stats bar */}
      <section className="bg-orange-500 py-8 px-4">
        <div className="max-w-4xl mx-auto grid grid-cols-3 gap-6 text-center text-white">
          <div><p className="text-3xl font-bold">5K+</p><p className="text-orange-100 text-sm">Happy Clients</p></div>
          <div><p className="text-3xl font-bold">4.9/5</p><p className="text-orange-100 text-sm">Average Rating</p></div>
          <div><p className="text-3xl font-bold">98%</p><p className="text-orange-100 text-sm">Satisfaction Rate</p></div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div key={t.name} className="bg-white border border-gray-100 rounded-2xl p-8 shadow-sm card-hover">
              <div className="flex gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className={`w-4 h-4 ${i < t.rating ? "fill-orange-400 text-orange-400" : "text-gray-200 fill-gray-200"}`} />
                ))}
              </div>
              <p className="text-gray-600 italic text-sm leading-relaxed mb-6">"{t.review}"</p>
              <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                <img src={t.img} alt={t.name} className="w-11 h-11 rounded-full object-cover" />
                <div>
                  <p className="font-bold text-gray-900 text-sm">{t.name}</p>
                  <p className="text-gray-400 text-xs">{t.city} · {t.type}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-orange-50 py-16 px-4 sm:px-6 text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-3">Share Your Experience</h2>
        <p className="text-gray-500 mb-6">We'd love to hear about your journey with PropIndia.</p>
        <Link href="/contact">
          <Button className="bg-orange-500 hover:bg-orange-600 text-white px-8">Submit Your Review</Button>
        </Link>
      </section>
    </main>
  )
}
