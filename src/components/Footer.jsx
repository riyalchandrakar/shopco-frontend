import {
  FaTwitter,
  FaFacebookF,
  FaInstagram,
  FaGithub,
} from "react-icons/fa";

import {
  SiVisa,
  SiMastercard,
  SiPaypal,
  SiApplepay,
  SiGooglepay,
} from "react-icons/si";

export default function FooterWithNewsletter() {
  return (
    <footer className="relative bg-[#F2F0F1] pt-24 md:pt-32 pb-12">

      {/* NEWSLETTER */}
      <div
        className="
          relative md:absolute
          md:-top-24 md:left-1/2 md:-translate-x-1/2
          w-full max-w-[1240px] px-6 z-10
        "
      >
        <div
          className="
            bg-black rounded-3xl
            p-6 md:p-10
            flex flex-col md:flex-row
            items-start md:items-center
            justify-between gap-6 md:gap-8
          "
        >
          <h3 className="text-white text-xl md:text-2xl font-black max-w-md">
            STAY UPTO DATE ABOUT <br className="hidden md:block" />
            OUR LATEST OFFERS
          </h3>

          <div className="flex flex-col gap-3 w-full max-w-none md:max-w-sm">
            <input
              type="email"
              placeholder="Enter your email address"
              className="rounded-full px-5 py-3 text-sm w-full"
            />
            <button className="bg-white rounded-full py-3 text-sm font-semibold w-full">
              Subscribe to Newsletter
            </button>
          </div>
        </div>
      </div>

      {/* FOOTER CONTENT */}
      <div className="max-w-[1240px] mx-auto px-6 relative z-0 mt-12 md:mt-0">

        <div
          className="
            grid grid-cols-2 gap-8
            md:grid-cols-5
            mb-10
          "
        >
          {/* Brand */}
          <div className="col-span-2 md:col-span-2">
            <h4 className="font-black text-xl mb-4">SHOP.CO</h4>
            <p className="text-sm text-black/60 max-w-sm mb-4">
              We have clothes that suits your style and which you're proud to wear.
            </p>

            {/* SOCIAL ICONS */}
            <div className="flex gap-4 text-black/70">
              <FaTwitter className="cursor-pointer hover:text-black" />
              <FaFacebookF className="cursor-pointer hover:text-black" />
              <FaInstagram className="cursor-pointer hover:text-black" />
              <FaGithub className="cursor-pointer hover:text-black" />
            </div>
          </div>

          {/* Links */}
          <FooterCol
            title="COMPANY"
            items={["About", "Features", "Works", "Career"]}
          />
          <FooterCol
            title="HELP"
            items={[
              "Customer Support",
              "Delivery Details",
              "Terms & Conditions",
              "Privacy Policy",
            ]}
          />
          <FooterCol
            title="RESOURCES"
            items={[
              "Free eBooks",
              "Development Tutorial",
              "How to - Blog",
              "Youtube Playlist",
            ]}
          />
        </div>

        {/* Bottom Bar */}
        <div
          className="
            border-t pt-6
            flex flex-col md:flex-row
            gap-4 md:gap-0
            items-center justify-between
            text-sm text-black/60
          "
        >
          <p>Shop.co © 2000–2023, All Rights Reserved</p>

          {/* PAYMENT ICONS */}
          <div className="flex gap-3 text-xl text-black/70">
            <SiVisa />
            <SiMastercard />
            <SiPaypal />
            <SiApplepay />
            <SiGooglepay />
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, items }) {
  return (
    <div>
      <h5 className="font-semibold mb-3 md:mb-4">{title}</h5>
      <ul className="space-y-2 text-sm text-black/60">
        {items.map((i) => (
          <li key={i} className="cursor-pointer hover:text-black">
            {i}
          </li>
        ))}
      </ul>
    </div>
  );
}
