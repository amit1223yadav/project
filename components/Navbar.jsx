import Link from 'next/link'
import { useState } from 'react'
import { Phone } from 'lucide-react'  // icon package: lucide-react

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-green-900 text-white">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-3">
        {/* Left: Logo */}
        <Link href="/" className="text-xl font-bold">
          Better
        </Link>

        {/* Right: Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-6">
          <button className="flex items-center gap-2 text-sm hover:text-green-300">
            <Phone size={18} /> 
          </button>
          <a href="#" className="text-sm hover:text-green-300">Sign in</a>
          <Link
            href="/start"
            className="bg-green-500 hover:bg-green-400 text-green-900 px-4 py-2 rounded-full font-semibold text-sm transition"
          >
            Get started
          </Link>
        </nav>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden p-2 rounded hover:bg-green-800"
          aria-label="Menu"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <path d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
           </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden flex flex-col px-6 py-4 space-y-4 bg-white shadow-lg border-t">
          <Link href="#">Buy</Link>
          <Link href="#">Refinance</Link>
          <Link href="#">HELOC</Link>
          <Link href="#">Rates</Link>
          <Link href="#">Better+</Link>

          {/* Contact Info */}
          <p className="text-sm text-gray-600 mt-4">
            📞 Call us anytime at{" "}
            <a href="tel:4155238837" className="text-green-600 underline">
              415-523-8837
            </a>
          </p>

          {/* Buttons */}
          <div className="mt-6 space-y-2">
            <button className="w-full bg-green-500 text-white py-2 rounded-lg font-medium">
              Get started
            </button>
            <button className="w-full border py-2 rounded-lg font-medium">
              Sign in
            </button>
          </div>
        </div>
      )}
    </header>
  );
}