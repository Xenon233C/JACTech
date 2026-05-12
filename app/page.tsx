export default function Home() {
  const products = [
    "Phones",
    "Laptops",
    "Chargers",
    "Power Banks",
    "Smart Watches",
    "Ear Pods",
  ];

  return (
    <main className="min-h-screen bg-gray-100">
      {/* Hero Section */}
      <section className="bg-blue-900 text-white py-20 px-6 text-center">
        <h1 className="text-6xl font-extrabold">JAC</h1>

        <p className="text-2xl mt-4">
          SMART TECH. BETTER LIFE.
        </p>

        <div className="mt-8 flex justify-center gap-4">
          <a
            href="tel:0249626489"
            className="bg-white text-blue-900 px-6 py-3 rounded-xl font-bold"
          >
            Call Us
          </a>

          <a
            href="https://wa.me/233509074471"
            className="bg-green-500 px-6 py-3 rounded-xl font-bold"
          >
            WhatsApp
          </a>
        </div>
      </section>

      {/* Products */}
      <section className="py-20 px-6">
        <h2 className="text-4xl font-bold text-center text-blue-900 mb-12">
          Featured Products
        </h2>

        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {products.map((item) => (
            <div
              key={item}
              className="bg-white rounded-2xl p-8 shadow-lg text-center"
            >
              <div className="text-6xl mb-4">📦</div>

              <h3 className="text-2xl font-bold text-blue-800">
                {item}
              </h3>

              <button className="mt-6 bg-blue-700 text-white px-6 py-3 rounded-xl">
                Buy Now
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Payments */}
      <section className="bg-blue-900 text-white py-16 text-center">
        <h2 className="text-4xl font-bold">
          Online Payment Available
        </h2>

        <p className="mt-4 text-lg">
          Pay securely with Mobile Money, Visa, or Mastercard.
        </p>
      </section>
    </main>
  );
}