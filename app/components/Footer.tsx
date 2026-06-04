import Link from "next/link"
import { Home, Phone, Mail, MapPin, Share2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

const footerLinks = {
  "Quick Links": [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Our Services", href: "/services" },
    { label: "Properties", href: "/properties" },
    { label: "Gallery", href: "/gallery" },
    { label: "Contact Us", href: "/contact" },
  ],
  "Properties": [
    { label: "Residential", href: "/properties?type=residential" },
    { label: "Commercial", href: "/properties?type=commercial" },
    { label: "Ongoing Projects", href: "/ongoing-projects" },
    { label: "New Launches", href: "/properties?status=new-launch" },
    { label: "Ready to Move", href: "/properties?status=ready" },
    { label: "Post Inquiry", href: "/inquiry" },
  ],
  "Company": [
    { label: "Why Choose Us", href: "/about#why" },
    { label: "Testimonials", href: "/testimonials" },
    { label: "Careers", href: "/careers" },
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms of Service", href: "/privacy-policy#terms" },
  ],
}

const socials = [
  { label: "Facebook", href: "#", letter: "f" },
  { label: "Twitter", href: "#", letter: "𝕏" },
  { label: "Instagram", href: "#", letter: "in" },
  { label: "YouTube", href: "#", letter: "▶" },
  { label: "LinkedIn", href: "#", letter: "Li" },
]

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">

        {/* Brand */}
        <div className="lg:col-span-2">
          <Link href="/" className="flex items-center gap-2 font-bold text-2xl text-orange-500 mb-4">
            <Home className="w-7 h-7" />
            <span>Prop<span className="text-white">India</span></span>
          </Link>
          <p className="text-sm leading-relaxed text-gray-400 mb-6">
            India's most trusted real estate platform. Discover verified residential and commercial properties across 50+ cities with complete transparency and expert guidance.
          </p>

          {/* Contact */}
          <div className="space-y-2 text-sm">
            <p className="flex items-center gap-2"><MapPin className="w-4 h-4 text-orange-500 shrink-0" /> Sector 62, Noida, Uttar Pradesh 201309</p>
            <p className="flex items-center gap-2"><Phone className="w-4 h-4 text-orange-500 shrink-0" /> <a href="tel:+919876543210" className="hover:text-orange-400">+91 98765 43210</a></p>
            <p className="flex items-center gap-2"><Mail className="w-4 h-4 text-orange-500 shrink-0" /> <a href="mailto:info@propindia.com" className="hover:text-orange-400">info@propindia.com</a></p>
          </div>

          {/* Socials */}
          <div className="flex gap-3 mt-6">
            {socials.map(({ href, label, letter }) => (
              <a key={label} href={href} aria-label={label} className="w-9 h-9 rounded-full bg-gray-700 hover:bg-orange-500 flex items-center justify-center transition-colors text-xs font-bold">
                {letter}
              </a>
            ))}
          </div>
        </div>

        {/* Links */}
        {Object.entries(footerLinks).map(([heading, links]) => (
          <div key={heading}>
            <h4 className="text-white font-bold mb-4 text-sm uppercase tracking-widest">{heading}</h4>
            <ul className="space-y-2">
              {links.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="text-sm text-gray-400 hover:text-orange-400 transition-colors">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Newsletter */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <p className="font-bold text-white">Subscribe to Our Newsletter</p>
            <p className="text-gray-400 text-sm">Get latest property updates and exclusive offers.</p>
          </div>
          <div className="flex gap-2 w-full md:w-auto">
            <Input
              type="email"
              placeholder="Enter your email"
              className="bg-gray-800 border-gray-700 text-white placeholder:text-gray-500 rounded-lg focus-visible:ring-orange-500 w-full md:w-64"
            />
            <Button className="bg-orange-500 hover:bg-orange-600 text-white shrink-0">Subscribe</Button>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-800 py-5 px-4 sm:px-6 text-center text-xs text-gray-500">
        <p>© {new Date().getFullYear()} PropIndia. All rights reserved. Designed with ❤️ in India.</p>
      </div>
    </footer>
  )
}
