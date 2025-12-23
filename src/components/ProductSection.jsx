import ProductCard from "./ProductCard";

export default function ProductSection({ title, products }) {
  return (
    <section className="py-20">
      <div className="max-w-[1240px] mx-auto px-6">

        {/* Title */}
        <h2 className="text-3xl font-black text-center mb-12">
          {title}
        </h2>

        {/* Cards */}
        <div className="grid grid-cols-4 gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>

        {/* View All */}
        <div className="flex justify-center mt-12">
          <button className="px-8 py-3 border rounded-full text-sm">
            View All
          </button>
        </div>
      </div>
    </section>
  );
}
