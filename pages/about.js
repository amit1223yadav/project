import Head from 'next/head'
import Navbar from '@/components/Navbar'

export default function About() {
  return (
    <>
      <Head>
        <title>About Us — Better Clone</title>
      </Head>
      <Navbar />

      <main className="bg-white">
        {/* Hero Section */}
        <section className="text-center py-20">
          <h2 className="text-green-600 font-medium">Our mission</h2>
          <h1 className="mt-4 text-3xl md:text-4xl font-bold max-w-3xl mx-auto">
            We’re making homeownership simpler, faster — and most importantly,
            more accessible for all Americans.
          </h1>
        </section>

        {/* Status quo broken */}
        <section className="grid md:grid-cols-2 gap-12 items-center px-6 md:px-20 py-16">
          <div>
            <h2 className="text-3xl font-bold">The status quo is broken</h2>
            <p className="mt-4 text-gray-700">
              The traditional processes around homeownership are opaque and stressful.
              Fees aren’t transparent and some are simply outrageous in size. Traditional
              mortgage lending is rife with unnecessary fees and slow, painful processes.
              It’s a system set up to benefit insiders — not you. Better.com CEO, Vishal Garg,
              set out to change that.
            </p>
            <button className="mt-6 bg-green-600 text-white px-6 py-3 rounded-md hover:bg-green-700">
              Read Vishal’s story
            </button>
          </div>
          <div>
            <img
              src="/about/video-thumbnail.jpg"
              alt="Vishal Garg video"
              className="rounded-xl shadow"
            />
          </div>
        </section>

        {/* How we're changing things */}
        <section className="bg-green-600 text-white text-center py-20 px-6">
          <h2 className="text-3xl font-bold">How we’re changing things</h2>
          <p className="mt-6 max-w-4xl mx-auto text-lg">
            Homeownership is a huge part of our economy. Housing overall is a $33 trillion
            business, and mortgages account for $15 trillion. Yet home finance operates in
            the same way it has for decades — through opaque systems and expensive
            intermediaries whose interests are misaligned with consumers’.
          </p>
          <p className="mt-4 max-w-4xl mx-auto text-lg">
            That’s why Better.com is redefining the homeownership process from the ground
            up. We’re using technology to make it faster and more efficient, and humans to
            help make it friendly and enjoyable.
          </p>
        </section>

        {/* Backed by */}
        <section className="py-20 text-center px-6">
          <h3 className="text-xl font-semibold">Backed by</h3>
          <div className="mt-10 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6 items-center justify-center">
            <img src="/about/softbank.png" alt="SoftBank" className="h-10 mx-auto" />
            <img src="/about/ally.png" alt="Ally" className="h-10 mx-auto" />
            <img src="/about/citi.png" alt="Citi" className="h-10 mx-auto" />
            <img src="/about/pingan.png" alt="Ping An" className="h-10 mx-auto" />
            <img src="/about/goldman.png" alt="Goldman Sachs" className="h-10 mx-auto" />
            <img src="/about/amex.png" alt="American Express" className="h-10 mx-auto" />
          </div>
        </section>

        {/* Company Timeline */}
        <section className="bg-gray-50 py-20 px-6">
          <h2 className="text-2xl font-bold text-center mb-16">Company timeline</h2>
          <div className="relative border-l-2 border-green-600 max-w-3xl mx-auto">
            {/* Example Timeline Item */}
            <div className="mb-12 ml-6">
              <div className="absolute -left-3.5 bg-green-600 text-white rounded-full px-3 py-1 text-sm">
                2014
              </div>
              <div className="mt-6 bg-white p-6 rounded-xl shadow">
                After Vishal Garg’s first attempt to purchase his own dream home,
                he quickly realized that the homebuying process is unnecessarily broken.
                This inspired him to found a technology-first company led by engineers
                and data experts with the mission of digitizing and automating home
                finance to make it cheaper, easier, and faster for all.
              </div>
            </div>

            <div className="mb-12 ml-6">
              <div className="absolute -left-3.5 bg-green-600 text-white rounded-full px-3 py-1 text-sm">
                2015
              </div>
              <div className="mt-6 bg-white p-6 rounded-xl shadow">
                Better Mortgage funds its first mortgage loan entirely online
                (without a single phone call!).
              </div>
            </div>

            {/* Add more years (2016, 2017, 2018, etc.) same structure */}
          </div>
        </section>

        {/* Related Posts */}
        <section className="py-20 px-6 bg-gray-50">
          <h2 className="text-xl font-semibold text-center mb-10">Related posts</h2>
          <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {[
              "The LGBTQ+ homeownership story in numbers",
              "Vishal Garg, Founder and CEO of Better",
              "The Year of the Home: 2020 in Review",
              "What is Better Mortgage?",
              "Why I Started Better Mortgage",
              "Finding Home: Dan and Louise",
              "Finding Home: Taisha",
              "How AI Mortgage Lending is Transforming the industry",
              "Self-employed? Here’s how to get a mortgage"
            ].map((title, i) => (
              <div key={i} className="bg-white rounded-xl shadow p-6">
                <h3 className="font-medium">{title}</h3>
                <a href="#" className="mt-4 inline-block text-green-600 hover:underline">
                  Read now →
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-green-50 px-6 py-12 grid md:grid-cols-4 gap-10 text-gray-700">
          <div>
            <h3 className="text-green-700 font-bold">Better</h3>
            <p className="mt-4 text-sm">
              Better is a family of companies serving all your homeownership needs.
            </p>
          </div>
          <div>
            <h4 className="font-semibold">Resources</h4>
            <ul className="mt-4 space-y-2 text-sm">
              <li>Home affordability calculator</li>
              <li>Mortgage calculator</li>
              <li>Free mortgage calculator</li>
              <li>Mortgage calculator with taxes</li>
              <li>Rent vs buy calculator</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold">Company</h4>
            <ul className="mt-4 space-y-2 text-sm">
              <li>About Us</li>
              <li>Careers</li>
              <li>Media</li>
              <li>Partner With Us</li>
              <li>Investor Relations</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold">Contact Us</h4>
            <ul className="mt-4 space-y-2 text-sm">
              <li>hello@better.com</li>
              <li>415-523-8837</li>
              <li>FAQ</li>
              <li>Glossary</li>
            </ul>
          </div>
        </footer>
      </main>
    </>
  )
}