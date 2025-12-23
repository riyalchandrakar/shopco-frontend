export default function ProductCard({
  name,
  image,
  rating,
  price,
  oldPrice,
  discount,
}) {
  return (
    <div>
      {/* Image box */}
      <div
        className="
          relative bg-[#F2F0F1] rounded-2xl
          h-[220px] md:h-[260px] lg:h-[280px]
          flex items-center justify-center
        "
      >
        <img
          src={image}
          alt={name}
          className="h-[170px] md:h-[200px] lg:h-[220px] object-contain"
        />

        {discount && (
          <span className="absolute bottom-3 right-3 bg-red-100 text-red-600 text-xs px-3 py-1 rounded-full">
            {discount}
          </span>
        )}
      </div>

      {/* Product info */}
      <div className="mt-3 lg:mt-4">
        <p className="text-sm font-semibold leading-snug">
          {name}
        </p>

        {/* Rating */}
        <div className="flex items-center gap-1 mt-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <span key={i} className="text-yellow-400 text-sm">
              ★
            </span>
          ))}
          <span className="text-xs text-black/60 ml-1">
            {rating}/5
          </span>
        </div>

        {/* Price */}
        <div className="flex items-center gap-2 mt-1 lg:mt-2">
          <span className="font-bold">${price}</span>
          {oldPrice && (
            <span className="text-sm text-black/40 line-through">
              ${oldPrice}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
