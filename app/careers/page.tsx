"use client"

import { useState } from "react"
import { MapPin, Clock, Briefcase } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

const openings = [
  { id: 1, title: "Senior Property Consultant", dept: "Sales", location: "Noida", type: "Full-time", exp: "3–5 years" },
  { id: 2, title: "Real Estate Analyst", dept: "Research", location: "Gurgaon", type: "Full-time", exp: "2–4 years" },
  { id: 3, title: "Digital Marketing Executive", dept: "Marketing", location: "Noida (Remote)", type: "Full-time", exp: "1–3 years" },
  { id: 4, title: "Property Legal Advisor", dept: "Legal", location: "Noida", type: "Full-time", exp: "5+ years" },
  { id: 5, title: "Customer Relationship Manager", dept: "CRM", location: "Mumbai", type: "Full-time", exp: "2–4 years" },
]

export default function CareersPage() {
  const [selected, setSelected] = useState<number | null>(null)
  const [submitted, setSubmitted] = useState(false)

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setSelected(null)
  }

  return (
    <main className="pt-[104px]">
      <section
        className="relative h-72 bg-cover bg-center flex items-center"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1600&q=80')" }}
      >
        <div className="absolute inset-0 bg-gray-900/70" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 text-white">
          <p className="text-orange-400 uppercase tracking-widest text-sm font-semibold mb-2">Join Our Team</p>
          <h1 className="text-4xl md:text-5xl font-bold">Careers at PropIndia</h1>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-3">Current Openings</h2>
          <p className="text-gray-500">Be part of India's fastest-growing real estate platform.</p>
        </div>

        {submitted && (
          <div className="bg-green-50 border border-green-200 rounded-2xl p-6 text-center mb-8">
            <p className="text-green-700 font-bold">Application submitted! We'll be in touch shortly.</p>
          </div>
        )}

        <div className="space-y-4">
          {openings.map((job) => (
            <div key={job.id} className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="text-lg font-bold text-gray-900">{job.title}</h3>
                  <div className="flex flex-wrap gap-3 mt-2 text-sm text-gray-500">
                    <span className="flex items-center gap-1"><Briefcase className="w-3.5 h-3.5" />{job.dept}</span>
                    <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" />{job.location}</span>
                    <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{job.exp}</span>
                    <span className="bg-orange-100 text-orange-700 px-2 py-0.5 rounded-full text-xs font-medium">{job.type}</span>
                  </div>
                </div>
                <Button
                  onClick={() => setSelected(job.id)}
                  className="bg-orange-500 hover:bg-orange-600 text-white shrink-0"
                >
                  Apply Now
                </Button>
              </div>

              {selected === job.id && (
                <form onSubmit={handleApply} className="mt-6 pt-6 border-t border-gray-100 grid sm:grid-cols-2 gap-4">
                  <Input required placeholder="Full Name" className="rounded-xl border-gray-200 focus-visible:ring-orange-500" />
                  <Input type="email" required placeholder="Email Address" className="rounded-xl border-gray-200 focus-visible:ring-orange-500" />
                  <Input type="tel" placeholder="Phone Number" className="rounded-xl border-gray-200 focus-visible:ring-orange-500" />
                  <Input placeholder="Current Company / Institution" className="rounded-xl border-gray-200 focus-visible:ring-orange-500" />
                  <Textarea placeholder="Cover Letter / Why you want to join" rows={3} className="sm:col-span-2 rounded-xl border-gray-200 focus-visible:ring-orange-500 resize-none" />
                  <div className="sm:col-span-2 flex gap-3">
                    <Button type="submit" className="bg-orange-500 hover:bg-orange-600 text-white">Submit Application</Button>
                    <Button type="button" variant="outline" onClick={() => setSelected(null)}>Cancel</Button>
                  </div>
                </form>
              )}
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}
