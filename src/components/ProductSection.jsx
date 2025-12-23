import ProductCard from "./ProductCard";

export default function ProductSection({ title, products }) {
  return (
    <section className="py-14 md:py-20">
      <div className="max-w-[1240px] mx-auto px-6">

        {/* Title */}
        <h2 className="text-2xl md:text-3xl font-black text-center mb-8 md:mb-12">
          {title}
        </h2>

        {/* Cards */}
        <div
          className="
            flex gap-4 overflow-x-auto
            md:grid md:grid-cols-4 md:gap-8
            scrollbar-hide
          "
        >
          {products.map((product) => (
            <div key={product.id} className="min-w-[220px] md:min-w-0">
              <ProductCard {...product} />
            </div>
          ))}
        </div>

        {/* View All */}
        <div className="flex justify-center mt-10 md:mt-12">
          <button className="px-8 py-3 border rounded-full text-sm">
            View All
          </button>
        </div>
      </div>
    </section>
  );
}
