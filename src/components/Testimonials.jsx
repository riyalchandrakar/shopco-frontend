export default function Testimonials() {
  const reviews = [
    {
      name: "Sarah M.",
      text:
        "I'm blown away by the quality and style of the clothes I received from Shop.co.",
    },
    {
      name: "Alex K.",
      text:
        "Finding clothes that align with my personal style used to be a challenge.",
    },
    {
      name: "James L.",
      text:
        "As someone who's always on the lookout for unique fashion pieces.",
    },
  ];

  return (
    <section className="pt-8 pb-40 bg-white">
      <div className="max-w-[1240px] mx-auto px-6">
        
        {/* Header */}
        <div className="flex justify-between items-center mb-10">
          <h2 className="text-3xl font-black">OUR HAPPY CUSTOMERS</h2>

          <div className="flex gap-2">
            <button className="w-8 h-8 border rounded-full">←</button>
            <button className="w-8 h-8 border rounded-full">→</button>
          </div>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-3 gap-6">
          {reviews.map((r, i) => (
            <div
              key={i}
              className="border rounded-2xl p-6 bg-white"
            >
              <div className="flex gap-1 text-yellow-400 mb-3">
                ★★★★★
              </div>

              <p className="text-sm text-black/70 mb-4">
                {r.text}
              </p>

              <p className="font-semibold">{r.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
