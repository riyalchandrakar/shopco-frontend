import hero from "../assets/hero.png";

export default function Hero() {
  return (
    <section className="bg-secondary">
      <div className="max-w-7xl mx-auto px-4 py-12 grid md:grid-cols-2 gap-8 items-center">
        <div>
          <h2 className="text-4xl md:text-6xl font-black leading-tight">
            FIND CLOTHES <br /> THAT MATCHES <br /> YOUR STYLE
          </h2>

          <p className="text-muted mt-4 max-w-md">
            Browse through our diverse range of meticulously crafted garments,
            designed to bring out your individuality.
          </p>

          <button className="mt-6 bg-black text-white px-8 py-3 rounded-full">
            Shop Now
          </button>
        </div>

        <img src={hero} alt="Hero" className="w-full" />
      </div>
    </section>
  );
}
