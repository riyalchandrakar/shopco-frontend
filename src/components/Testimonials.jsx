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
    <section className="pt-12 pb-24 md:pt-8 md:pb-40 bg-white">
      <div className="max-w-[1240px] mx-auto px-6">

        {/* Header */}
        <div className="flex justify-center md:justify-between items-center mb-8 md:mb-10">
          <h2 className="text-2xl md:text-3xl font-black text-center md:text-left">
            OUR HAPPY CUSTOMERS
          </h2>

          {/* Desktop arrows only */}
          <div className="hidden md:flex gap-2">
            <button className="w-8 h-8 border rounded-full">←</button>
            <button className="w-8 h-8 border rounded-full">→</button>
          </div>
        </div>

        {/* Cards */}
        <div
          className="
            flex gap-4 overflow-x-auto
            md:grid md:grid-cols-3 md:gap-6
            scrollbar-hide
          "
        >
          {reviews.map((r, i) => (
            <div
              key={i}
              className="
                min-w-[260px] md:min-w-0
                border rounded-2xl p-5 md:p-6
                bg-white
              "
            >
              {/* Stars */}
              <div className="flex gap-1 text-yellow-400 mb-3 text-sm">
                ★★★★★
              </div>

              <p className="text-sm text-black/70 mb-4 leading-relaxed">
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
