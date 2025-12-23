import HeroImage from "../assets/hero-model.png";
import Star from "../assets/star.svg";
import Versace from "../assets/brands/versace.svg";
import Zara from "../assets/brands/zara.svg";
import Gucci from "../assets/brands/gucci.svg";
import Prada from "../assets/brands/prada.svg";
import CalvinKlein from "../assets/brands/calvin-klein.svg";


export default function Hero() {
  return (
    <section className="bg-[#F2F0F1]">
      
      {/* OUTER HERO (for stars positioning) */}
      <div className="relative max-w-[1440px] mx-auto">

        <div className="max-w-[1240px] mx-auto px-6 pt-[72px] pb-[0px] flex">
          
          {/* LEFT CONTENT */}
          <div className="w-[520px]">
            <h1 className="text-[56px] leading-[64px] font-black text-black">
              FIND CLOTHES <br />
              THAT MATCHES <br />
              YOUR STYLE
            </h1>

            <p className="mt-6 text-[16px] leading-[24px] text-black/60 max-w-[420px]">
              Browse through our diverse range of meticulously crafted garments,
              designed to bring out your individuality and cater to your sense of style.
            </p>

            <button className="mt-8 bg-black text-white text-sm px-8 py-3 rounded-full">
              Shop Now
            </button>

            {/* STATS */}
            <div className="mt-10 flex gap-10">
              <Stat value="200+" label="International Brands" />
              <Stat value="2,000+" label="High-Quality Products" />
              <Stat value="30,000+" label="Happy Customers" />
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="flex-1 flex justify-end">
            <img
              src={HeroImage}
              alt="Hero"
              className="h-[520px] object-contain"
            />
          </div>
        </div>

        {/* ⭐ BIG STAR (FIGMA EXACT – relative to 1440px) */}
        <img
          src={Star}
          alt=""
          className="absolute top-[220px] left-[1255px] w-[104px] h-[104px]"
        />

        {/* ⭐ SMALL STAR (FIGMA EXACT – relative to 1440px) */}
        <img
          src={Star}
          alt=""
          className="absolute top-[431px] left-[750px] w-[56px] h-[56px]"
        />
      </div>

      {/* BRAND STRIP */}
  <div className="bg-black py-6">
  <div className="max-w-[1240px] mx-auto flex justify-between items-center px-6">
    
    <img src={Versace} alt="Versace" className="h-6" />
    <img src={Zara} alt="Zara" className="h-6" />
    <img src={Gucci} alt="Gucci" className="h-6" />
    <img src={Prada} alt="Prada" className="h-6" />
    <img src={CalvinKlein} alt="Calvin Klein" className="h-6" />

  </div>
</div>

    </section>
  );
}

function Stat({ value, label }) {
  return (
    <div>
      <p className="text-[24px] font-bold">{value}</p>
      <p className="text-[14px] text-black/60">{label}</p>
    </div>
  );
}
