export default function Testimonials() {
  return (
    <section className="py-12">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-black mb-8">
          OUR HAPPY CUSTOMERS
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="border p-6 rounded-xl">
              <p className="text-sm text-muted">
                “Amazing quality and style. Exceeded my expectations.”
              </p>
              <h4 className="mt-4 font-semibold">Customer Name</h4>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
