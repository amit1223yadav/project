import { useState } from "react";

export default function Calculator() {
  const [price, setPrice] = useState(400000);
  const [down, setDown] = useState(80000);
  const [rate, setRate] = useState(6.5);
  const [years, setYears] = useState(30);
  const [payment, setPayment] = useState(null);

  const calculate = () => {
    const loanAmount = price - down;
    const monthlyRate = rate / 100 / 12;
    const n = years * 12;
    const monthly =
      (loanAmount * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -n));
    setPayment(monthly.toFixed(2));
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Navbar */}
      <nav className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
          {/* Logo */}
          <div className="text-green-700 font-bold text-xl">MyMortgage</div>

          {/* Links */}
          <div className="hidden md:flex space-x-6 text-gray-700 font-medium">
            <a href="/calculator" className="hover:text-green-600">Calculator</a>
            <a href="/rates" className="hover:text-green-600">Rates</a>
            <a href="/faq" className="hover:text-green-600">FAQ</a>
            <a href="/contact" className="hover:text-green-600">Contact</a>
          </div>

          {/* CTA */}
          <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-semibold">
            Get Started
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="text-center py-12 bg-green-700 text-white">
        <h1 className="text-4xl font-bold">Mortgage Calculator</h1>
        <p className="mt-2 text-lg">
          Estimate your monthly payments and see what fits your budget.
        </p>
      </section>

      {/* Calculator Card */}
      <section className="flex justify-center mt-10 px-4">
        <div className="bg-white shadow-xl rounded-2xl p-6 w-full max-w-3xl">
          <h2 className="text-xl font-semibold mb-4">Enter your details</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium">Home Price ($)</label>
              <input
                type="number"
                value={price}
                onChange={(e) => setPrice(+e.target.value)}
                className="w-full border rounded-lg p-2 mt-1"
              />
            </div>
            <div>
              <label className="block text-sm font-medium">Down Payment ($)</label>
              <input
                type="number"
                value={down}
                onChange={(e) => setDown(+e.target.value)}
                className="w-full border rounded-lg p-2 mt-1"
              />
            </div>
            <div>
              <label className="block text-sm font-medium">Interest Rate (%)</label>
              <input
                type="number"
                value={rate}
                onChange={(e) => setRate(+e.target.value)}
                className="w-full border rounded-lg p-2 mt-1"
              />
            </div>
            <div>
              <label className="block text-sm font-medium">Loan Term (Years)</label>
              <input
                type="number"
                value={years}
                onChange={(e) => setYears(+e.target.value)}
                className="w-full border rounded-lg p-2 mt-1"
              />
            </div>
          </div>
          <button
            onClick={calculate}
            className="mt-6 w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-lg transition"
          >
            Calculate Payment
          </button>

          {payment && (
            <div className="mt-6 bg-green-50 p-6 rounded-xl">
              <h3 className="text-2xl font-bold text-green-700 text-center">
                ${payment} / month
              </h3>
              <p className="text-gray-600 text-center">Estimated monthly payment</p>

              <div className="mt-4 grid grid-cols-2 gap-3 text-sm text-gray-700">
                <div className="flex justify-between">
                  <span>Principal & Interest</span>
                  <span>${(payment * 0.7).toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Taxes</span>
                  <span>${(payment * 0.15).toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Insurance</span>
                  <span>${(payment * 0.1).toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>HOA & Utilities</span>
                  <span>${(payment * 0.05).toFixed(2)}</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Steps Section */}
      <section className="max-w-5xl mx-auto py-16 px-4">
        <h2 className="text-2xl font-bold text-center mb-8">
          Get pre-approved in 3 easy steps
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {["Apply Online", "Get Pre-Approved", "Find Your Home"].map((step, i) => (
            <div
              key={i}
              className="bg-white shadow rounded-xl p-6 text-center hover:shadow-lg transition"
            >
              <div className="text-green-600 text-3xl font-bold mb-2">
                {i + 1}
              </div>
              <h3 className="font-semibold">{step}</h3>
              <p className="text-gray-600 text-sm mt-2">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-white py-16 px-4">
        <h2 className="text-2xl font-bold text-center mb-8">
          Frequently Asked Questions
        </h2>
        <div className="max-w-3xl mx-auto space-y-4">
          {[
            { q: "How does the calculator work?", a: "It estimates your monthly mortgage based on the inputs you provide." },
            { q: "Are taxes and insurance included?", a: "Yes, estimated amounts for taxes and insurance are factored in." },
            { q: "Can I change loan terms?", a: "Yes, adjust years and rate to see how payments change." }
          ].map((faq, i) => (
            <details
              key={i}
              className="border rounded-lg p-4 cursor-pointer"
            >
              <summary className="font-semibold">{faq.q}</summary>
              <p className="text-gray-600 mt-2">{faq.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Disclaimer */}
      <footer className="text-center py-6 text-gray-500 text-sm">
        These calculations are estimates and for illustrative purposes only.
        Actual amounts may vary based on your lender and location.
      </footer>
    </div>
  );
}