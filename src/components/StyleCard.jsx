export default function StyleCard({ title, image, className, position }) {
  return (
    <div
      className={`relative rounded-2xl overflow-hidden bg-white ${className}`}
    >
      <img
        src={image}
        alt={title}
        className={`w-full h-full object-cover ${position}`}
      />

      <span className="absolute top-6 left-6 text-lg font-semibold text-black">
        {title}
      </span>
    </div>
  );
}

