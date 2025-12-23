import HeroImage from "../assets/hero-model.png";
import Star from "../assets/star.svg";
import Versace from "../assets/brands/versace.svg";
import Zara from "../assets/brands/zara.svg";
import Gucci from "../assets/brands/gucci.svg";
import Prada from "../assets/brands/prada.svg";
import CalvinKlein from "../assets/brands/calvin-klein.svg";

export default function Hero() {
  return (
    <section className="bg-[#F2F0F1] overflow-x-hidden">
      {/* OUTER HERO */}
      <div className="relative max-w-[1440px] mx-auto overflow-x-hidden">

        <div className="max-w-[1240px] mx-auto px-6 pt-[72px] flex flex-col md:flex-row">

          {/* LEFT CONTENT */}
          <div className="w-full md:w-[520px] text-center md:text-left z-10">

            <h1
              className="
                text-[36px] leading-[42px]
                md:text-[56px] md:leading-[64px]
                font-black text-black
              "
            >
              FIND CLOTHES <br />
              THAT MATCHES <br />
              YOUR STYLE
            </h1>

            <p
              className="
                mt-4 md:mt-6
                text-[14px] md:text-[16px]
                leading-[22px] md:leading-[24px]
                text-black/60
                max-w-full md:max-w-[420px]
                mx-auto md:mx-0
              "
            >
              Browse through our diverse range of meticulously crafted garments,
              designed to bring out your individuality and cater to your sense of style.
            </p>

            <button
              className="
                mt-6 md:mt-8
                bg-black text-white text-sm
                px-10 py-3 rounded-full
              "
            >
              Shop Now
            </button>

            {/* STATS */}
            <div
              className="
                mt-8 md:mt-10
                flex flex-wrap justify-center md:justify-start
                gap-6 md:gap-10
              "
            >
              <Stat value="200+" label="International Brands" />
              <Stat value="2,000+" label="High-Quality Products" />
              <Stat value="30,000+" label="Happy Customers" />
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div
            className="
              relative
              w-full md:flex-1
              flex justify-center md:justify-end
              mt-10 md:mt-0
              overflow-hidden
            "
          >
            <img
              src={HeroImage}
              alt="Hero"
              className="
                h-[360px] md:h-[560px]
                scale-[1.15] md:scale-[1.1]
                object-contain
              "
            />

            {/* ⭐ BIG STAR – MOBILE (Figma aligned) */}
            <img
              src={Star}
              alt=""
              className="
                absolute
                top-[20px] right-[24px]
                w-[40px] h-[40px]
                md:hidden
              "
            />

            {/* ⭐ SMALL STAR – MOBILE (Figma aligned) */}
            <img
              src={Star}
              alt=""
              className="
                absolute
                top-[220px] left-[20px]
                w-[28px] h-[28px]
                md:hidden
              "
            />
          </div>
        </div>

        {/* ⭐ DESKTOP STARS (EXACT AS FIGMA – untouched) */}
        <img
          src={Star}
          alt=""
          className="
            hidden md:block
            absolute top-[220px] left-[1255px]
            w-[104px] h-[104px]
          "
        />
        <img
          src={Star}
          alt=""
          className="
            hidden md:block
            absolute top-[431px] left-[750px]
            w-[56px] h-[56px]
          "
        />
      </div>

      {/* BRAND STRIP */}
      <div className="bg-black py-6 overflow-x-hidden">
        <div
          className="
            max-w-[1240px] mx-auto px-6
            flex gap-8 items-center
            overflow-x-auto md:overflow-visible
            justify-start md:justify-between
          "
        >
          <img src={Versace} alt="Versace" className="h-6 shrink-0" />
          <img src={Zara} alt="Zara" className="h-6 shrink-0" />
          <img src={Gucci} alt="Gucci" className="h-6 shrink-0" />
          <img src={Prada} alt="Prada" className="h-6 shrink-0" />
          <img src={CalvinKlein} alt="Calvin Klein" className="h-6 shrink-0" />
        </div>
      </div>
    </section>
  );
}

function Stat({ value, label }) {
  return (
    <div className="text-center md:text-left">
      <p className="text-[20px] md:text-[24px] font-bold">{value}</p>
      <p className="text-[13px] md:text-[14px] text-black/60">{label}</p>
    </div>
  );
}
