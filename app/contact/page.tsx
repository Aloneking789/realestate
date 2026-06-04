"use client"

import { useState } from "react"
import { MapPin, Phone, Mail, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <main className="pt-[104px]">
      <section
        className="relative h-72 bg-cover bg-center flex items-center"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1497366216548-37526070297c?w=1600&q=80')" }}
      >
        <div className="absolute inset-0 bg-gray-900/70" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 text-white">
          <p className="text-orange-400 uppercase tracking-widest text-sm font-semibold mb-2">Reach Out</p>
          <h1 className="text-4xl md:text-5xl font-bold">Contact Us</h1>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20 grid md:grid-cols-2 gap-16">
        {/* Info */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Get In Touch</h2>
          <div className="space-y-5">
            {[
              { icon: MapPin, title: "Office Address", text: "Plot 12, Sector 62, Noida, Uttar Pradesh 201309, India" },
              { icon: Phone, title: "Phone Number", text: "+91 98765 43210 | +91 98765 43211" },
              { icon: Mail, title: "Email Address", text: "info@propindia.com | sales@propindia.com" },
              { icon: Clock, title: "Working Hours", text: "Mon – Sat: 9:00 AM – 7:00 PM | Sun: 10:00 AM – 4:00 PM" },
            ].map(({ icon: Icon, title, text }) => (
              <div key={title} className="flex gap-4">
                <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 text-orange-500" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900 text-sm">{title}</p>
                  <p className="text-gray-500 text-sm mt-0.5">{text}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Map placeholder */}
          <div className="mt-8 rounded-2xl overflow-hidden border border-gray-100 h-56 bg-gray-100 flex items-center justify-center">
            <iframe
              src="https://maps.google.com/maps?q=Sector+62+Noida&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              title="Office Location"
            />
          </div>
        </div>

        {/* Form */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Send a Message</h2>
          {submitted ? (
            <div className="bg-green-50 border border-green-200 rounded-2xl p-8 text-center">
              <p className="text-green-600 font-bold text-lg">Thank you!</p>
              <p className="text-gray-600 mt-2 text-sm">We've received your message and will get back to you within 24 hours.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <Input placeholder="Your Name" required className="rounded-xl border-gray-200 focus-visible:ring-orange-500" />
                <Input type="email" placeholder="Email Address" required className="rounded-xl border-gray-200 focus-visible:ring-orange-500" />
              </div>
              <Input type="tel" placeholder="Phone Number" className="rounded-xl border-gray-200 focus-visible:ring-orange-500" />
              <Input placeholder="Subject" className="rounded-xl border-gray-200 focus-visible:ring-orange-500" />
              <Textarea rows={5} placeholder="Your Message" required className="rounded-xl border-gray-200 focus-visible:ring-orange-500 resize-none" />
              <Button type="submit" className="w-full bg-orange-500 hover:bg-orange-600 text-white h-12 rounded-xl text-base">
                Send Message
              </Button>
            </form>
          )}
        </div>
      </section>
    </main>
  )
}
