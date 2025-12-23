import ProductCard from "./ProductCard";

export default function ProductSection({ title, products }) {
  return (
    <section className="py-14 lg:py-20">
      <div className="max-w-[1240px] mx-auto px-6">

        {/* Title */}
        <h2 className="text-2xl lg:text-3xl font-black text-center mb-8 lg:mb-12">
          {title}
        </h2>

        {/* Cards */}
        <div
          className="
            flex gap-4 overflow-x-auto
            md:grid md:grid-cols-2 md:gap-6 md:overflow-visible
            lg:grid-cols-4 lg:gap-8
          "
        >
          {products.map((product) => (
            <div key={product.id} className="min-w-[220px] md:min-w-0">
              <ProductCard {...product} />
            </div>
          ))}
        </div>

        {/* View All */}
        <div className="flex justify-center mt-10 lg:mt-12">
          <button className="px-8 py-3 border rounded-full text-sm">
            View All
          </button>
        </div>
      </div>
    </section>
  );
}
