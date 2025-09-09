import Head from 'next/head'
import Navbar from '@/components/Navbar'
import { Home, DollarSign, Phone } from 'lucide-react'

export default function Start() {
  return (
    <>
      <Head><title>Get Started — BetterClone</title></Head>
      <Navbar />

      <main className="max-w-3xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center">
          <div className="mx-auto w-14 h-14 flex items-center justify-center rounded-full bg-green-100 shadow-md">
            <Home className="w-7 h-7 text-green-600" />
          </div>
          <h2 className="mt-6 text-2xl font-semibold">Hi, I'm Betsy!</h2>
          <p className="text-lg text-gray-600">What can I help you with?</p>
        </div>

        {/* Options */}
        <div className="mt-8 grid gap-4">
          <button className="flex items-center gap-3 rounded-xl border p-4 hover:bg-green-50 transition">
            <Home className="w-6 h-6 text-green-600" />
            <span className="font-medium">Buying a home</span>
          </button>
          <button className="flex items-center gap-3 rounded-xl border p-4 hover:bg-green-50 transition">
            <DollarSign className="w-6 h-6 text-green-600" />
            <span className="font-medium">Refinancing my mortgage</span>
          </button>
          <button className="flex items-center gap-3 rounded-xl border p-4 hover:bg-green-50 transition">
            <DollarSign className="w-6 h-6 text-green-600" />
            <span className="font-medium">Get cash from my home</span>
          </button>
        </div>

        {/* Stats */}
        <div className="mt-10 grid grid-cols-2 text-center gap-6">
          <div>
            <h3 className="text-2xl font-bold">$100B</h3>
            <p className="text-sm text-gray-600">home loans funded entirely online</p>
          </div>
          <div>
            <h3 className="text-2xl font-bold">400K</h3>
            <p className="text-sm text-gray-600">Customers who chose a Better Mortgage</p>
          </div>
        </div>

        {/* Unlock Section */}
        <div className="mt-10 bg-green-50 rounded-xl p-6 space-y-3">
          <p className="font-medium">After a few questions, you’ll unlock:</p>
          <ul className="space-y-2 text-gray-700">
            <li className="flex items-center gap-2">
              <span className="text-green-600">✓</span> Custom mortgage rates
            </li>
            <li className="flex items-center gap-2">
              <span className="text-green-600">✓</span> Exclusive offers
            </li>
            <li className="flex items-center gap-2">
              <span className="text-green-600">✓</span> A personalized dashboard
            </li>
          </ul>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-50 border-t mt-16 py-8 px-4 text-center text-sm text-gray-600">
        <p>© 2025 BetterClone — Demo Project</p>
      </footer>
    </>
  )
}
