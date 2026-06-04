"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

export default function InquiryPage() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <main className="pt-[104px] min-h-screen bg-gray-50">
      <section className="max-w-3xl mx-auto px-4 sm:px-6 py-16">
        <div className="text-center mb-10">
          <p className="text-orange-500 uppercase tracking-widest text-sm font-semibold mb-2">Property Inquiry</p>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">Tell Us What You're Looking For</h1>
          <p className="text-gray-500">Fill out the form below and our property expert will contact you within 24 hours.</p>
        </div>

        {submitted ? (
          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-10 text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-5">
              <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Inquiry Submitted!</h2>
            <p className="text-gray-500 mb-8">Thank you for reaching out. Our team will contact you shortly with relevant property options.</p>
            <Button onClick={() => setSubmitted(false)} className="bg-orange-500 hover:bg-orange-600 text-white">Submit Another Inquiry</Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="bg-white rounded-3xl border border-gray-100 shadow-sm p-8 space-y-5">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Full Name *</label>
              <Input required placeholder="Enter your full name" className="rounded-xl border-gray-200 focus-visible:ring-orange-500" />
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Email *</label>
                <Input type="email" required placeholder="your.email@example.com" className="rounded-xl border-gray-200 focus-visible:ring-orange-500" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Phone Number *</label>
                <Input type="tel" required placeholder="+91 98765 43210" className="rounded-xl border-gray-200 focus-visible:ring-orange-500" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Property Type *</label>
              <select required className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-orange-500">
                <option value="">Select property type</option>
                <option>Residential Apartment</option>
                <option>Villa</option>
                <option>Plot</option>
                <option>Commercial Office</option>
                <option>Retail Shop</option>
                <option>Warehouse</option>
              </select>
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Purpose *</label>
                <select required className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-orange-500">
                  <option value="">Select purpose</option>
                  <option>Buy</option>
                  <option>Rent</option>
                  <option>Invest</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Budget Range *</label>
                <select required className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-orange-500">
                  <option value="">Select budget</option>
                  <option>Under ₹50 Lakhs</option>
                  <option>₹50L – ₹1 Cr</option>
                  <option>₹1 Cr – ₹2 Cr</option>
                  <option>₹2 Cr – ₹5 Cr</option>
                  <option>Above ₹5 Cr</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Preferred Location *</label>
              <Input required placeholder="City, Sector, or Locality" className="rounded-xl border-gray-200 focus-visible:ring-orange-500" />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Additional Requirements</label>
              <Textarea rows={4} placeholder="Share your specific requirements, timeline, or preferences..." className="rounded-xl border-gray-200 focus-visible:ring-orange-500 resize-none" />
            </div>

            <Button type="submit" className="w-full bg-orange-500 hover:bg-orange-600 text-white h-12 rounded-xl text-base font-semibold">
              Submit Inquiry
            </Button>

            <p className="text-xs text-gray-400 text-center">By submitting, you agree to our terms and privacy policy.</p>
          </form>
        )}
      </section>
    </main>
  )
}
