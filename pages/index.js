import Head from 'next/head'
import Link from 'next/link'
import Navbar from '@/components/Navbar'

export default function Home() {
  return (
    <>
      <Head>
        <title>BetterClone — Home</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <Navbar />

      {/* Hero Section */}
      <section className="bg-green-900 text-white py-20">
        <div className="container mx-auto px-6 md:px-12 text-center md:text-left md:flex md:items-center md:justify-between">
          <div className="max-w-xl">
            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
              The first <span className="text-green-300">AI-powered</span> Mortgage
            </h1>
            <p className="mt-4 text-lg text-gray-200">
              Our tech unlocks lower rates, higher chances of approval, and a lightning-fast process from approval to closing.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Link href="/start" className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg font-semibold text-center">
                Get started
              </Link>
              <Link href="/calculator" className="border border-white hover:bg-white hover:text-green-900 text-white px-6 py-3 rounded-lg font-semibold text-center">
                Try Calculator
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-gray-50 py-16">
        <div className="container mx-auto px-6 md:px-12">
          <h2 className="text-3xl font-bold text-center md:text-left">Got questions? We've got answers</h2>
          <div className="mt-10 grid md:grid-cols-2 gap-8">
            
            {/* Card 1 */}
            <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold">How AI Mortgage Lending is Transforming the Home Loan Process</h3>
              <p className="mt-2 text-gray-600">
                Kick your home loan into hyperdrive. Going from locked rate to commitment letter in just one day.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold">One Day Mortgage</h3>
              <p className="mt-2 text-gray-600">
                Traditional lenders take weeks. We do it in a single day. Get your letter faster than ever.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold">Better HELOC</h3>
              <p className="mt-2 text-gray-600">
                Unlock up to 90% of your home equity as cash in as little as 7 days.
              </p>
            </div>

            {/* Card 4 */}
            <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold">Insurance</h3>
              <p className="mt-2 text-gray-600">
                Protect what matters most with simple, transparent home insurance options.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-100 border-t mt-12">
        <div className="container mx-auto px-6 md:px-12 py-10 grid md:grid-cols-4 gap-8 text-sm text-gray-600">
          <div>
            <h4 className="font-bold text-gray-800 mb-3">Better</h4>
            <p>Better is a family of companies serving all your homeownership needs.</p>
          </div>
          <div>
            <h4 className="font-bold text-gray-800 mb-3">Resources</h4>
            <ul className="space-y-2">
              <li><Link href="/calculator">Mortgage calculator</Link></li>
              <li><Link href="/start">Home affordability</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-gray-800 mb-3">Company</h4>
            <ul className="space-y-2">
              <li><Link href="/about">About Us</Link></li>
              <li><a href="#">Careers</a></li>
              <li><a href="#">Media</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-gray-800 mb-3">Contact</h4>
            <ul className="space-y-2">
              <li>Email: hello@better.com</li>
              <li>Phone: 415-523-8837</li>
            </ul>
          </div>
        </div>
        <div className="border-t text-center text-xs text-gray-500 py-4">
          © {new Date().getFullYear()} BetterClone — Demo only
        </div>
      </footer>
    </>
  )
}