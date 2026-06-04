import { CheckCircle2, Users, Award, Building2, TrendingUp } from "lucide-react"

const team = [
  { name: "Rajiv Malhotra", role: "Founder & CEO", img: "https://i.pravatar.cc/200?img=15" },
  { name: "Sunita Kapoor", role: "Director – Residential", img: "https://i.pravatar.cc/200?img=47" },
  { name: "Arun Sharma", role: "Head – Commercial", img: "https://i.pravatar.cc/200?img=12" },
  { name: "Pooja Gupta", role: "Legal & Compliance", img: "https://i.pravatar.cc/200?img=49" },
]

const achievements = [
  { icon: Building2, value: "10K+", label: "Properties Listed" },
  { icon: Users, value: "5K+", label: "Happy Clients" },
  { icon: Award, value: "50+", label: "Cities Covered" },
  { icon: TrendingUp, value: "15+", label: "Years Experience" },
]

const values = [
  "Transparency in every transaction",
  "Client-first approach",
  "Verified & legally clear properties",
  "Expert team of consultants",
  "End-to-end support",
  "Ethical & professional conduct",
]

export default function AboutPage() {
  return (
    <main className="pt-[104px]">

      {/* Hero */}
      <section
        className="relative h-72 bg-cover bg-center flex items-center"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1600&q=80')" }}
      >
        <div className="absolute inset-0 bg-gray-900/70" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 text-white">
          <p className="text-orange-400 uppercase tracking-widest text-sm font-semibold mb-2">About Us</p>
          <h1 className="text-4xl md:text-5xl font-bold">Our Story & Mission</h1>
        </div>
      </section>

      {/* Company History */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <p className="text-orange-500 font-semibold text-sm uppercase tracking-widest mb-3">Our History</p>
          <h2 className="text-3xl font-bold text-gray-900 mb-5">Building Dreams Since 2009</h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            Founded in 2009, PropIndia started as a small consultancy in Noida with a vision to make property buying transparent and hassle-free. Over 15 years, we've grown into one of India's most trusted real estate platforms operating across 50+ cities.
          </p>
          <p className="text-gray-600 leading-relaxed">
            We have helped thousands of families find their dream homes and investors build profitable portfolios. Our team of 200+ certified real estate professionals ensures every client receives personalized guidance.
          </p>
        </div>
        <img
          src="https://images.unsplash.com/photo-1560472355-536de3962603?w=800&q=80"
          alt="Company office"
          className="rounded-3xl object-cover h-80 w-full"
        />
      </section>

      {/* Stats */}
      <section className="bg-orange-500 py-14 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
          {achievements.map(({ icon: Icon, value, label }) => (
            <div key={label} className="flex flex-col items-center gap-2">
              <Icon className="w-8 h-8 opacity-80" />
              <p className="text-3xl font-bold">{value}</p>
              <p className="text-orange-100 text-sm">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 px-4 sm:px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8">
          <div className="bg-white rounded-3xl p-10 shadow-sm border border-gray-100">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
            <p className="text-gray-600 leading-relaxed">
              To simplify and democratize the real estate experience in India by providing transparent, technology-driven, and expert-backed property solutions for every Indian family.
            </p>
          </div>
          <div className="bg-orange-500 rounded-3xl p-10 text-white">
            <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
            <p className="leading-relaxed opacity-90">
              To be India's most trusted and comprehensive real estate ecosystem — connecting buyers, sellers, and investors with verified opportunities across every city in the country.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 px-4 sm:px-6 max-w-7xl mx-auto" id="why">
        <div className="text-center mb-12">
          <p className="text-orange-500 font-semibold text-sm uppercase tracking-widest mb-2">What We Stand For</p>
          <h2 className="text-3xl font-bold text-gray-900">Our Core Values</h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {values.map((v) => (
            <div key={v} className="flex items-center gap-3 bg-orange-50 rounded-xl px-5 py-4 border border-orange-100">
              <CheckCircle2 className="w-5 h-5 text-orange-500 shrink-0" />
              <span className="text-gray-700 font-medium text-sm">{v}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Leadership */}
      <section className="bg-gray-50 py-20 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-orange-500 font-semibold text-sm uppercase tracking-widest mb-2">Meet The Team</p>
            <h2 className="text-3xl font-bold text-gray-900">Our Leadership</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((m) => (
              <div key={m.name} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 text-center card-hover">
                <img src={m.img} alt={m.name} className="w-full h-52 object-cover" />
                <div className="p-5">
                  <h4 className="font-bold text-gray-900">{m.name}</h4>
                  <p className="text-orange-500 text-sm mt-1">{m.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
