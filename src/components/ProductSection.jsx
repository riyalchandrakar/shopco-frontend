export default function ProductSection({ title }) {
  return (
    <section className="py-12">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-black mb-8">{title}</h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="border rounded-xl p-4">
              <div className="bg-secondary h-48 rounded-lg mb-4" />
              <h4 className="font-semibold">Product Name</h4>
              <p className="text-sm text-muted">$120</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-8">
          <button className="border px-8 py-3 rounded-full">
            View All
          </button>
        </div>
      </div>
    </section>
  );
}
