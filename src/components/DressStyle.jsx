export default function DressStyle() {
  return (
    <section className="py-12 bg-secondary">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-black mb-8">
          BROWSE BY DRESS STYLE
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          {["Casual", "Formal", "Party", "Gym"].map((style) => (
            <div
              key={style}
              className="h-40 bg-white rounded-xl flex items-center justify-center text-xl font-semibold"
            >
              {style}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
