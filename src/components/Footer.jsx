export default function FooterWithNewsletter() {
  return (
    <footer className="relative bg-[#F2F0F1] pt-32 pb-12">
      
      {/* NEWSLETTER (OVERLAPPING BOX) */}
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-full max-w-[1240px] px-6 z-10">
        <div className="bg-black rounded-3xl p-10 flex items-center justify-between gap-8">
          
          <h3 className="text-white text-2xl font-black max-w-md">
            STAY UPTO DATE ABOUT <br /> OUR LATEST OFFERS
          </h3>

          <div className="flex flex-col gap-3 w-full max-w-sm">
            <input
              type="email"
              placeholder="Enter your email address"
              className="rounded-full px-5 py-3 text-sm"
            />
            <button className="bg-white rounded-full py-3 text-sm font-semibold">
              Subscribe to Newsletter
            </button>
          </div>
        </div>
      </div>

      {/* FOOTER CONTENT */}
      <div className="max-w-[1240px] mx-auto px-6 relative z-0">
        
        <div className="grid grid-cols-5 gap-8 mb-10">
          
          {/* Brand */}
          <div className="col-span-2">
            <h4 className="font-black text-xl mb-4">SHOP.CO</h4>
            <p className="text-sm text-black/60 max-w-sm">
              We have clothes that suits your style and which you're proud to wear.
            </p>
          </div>

          {/* Links */}
          <FooterCol title="COMPANY" items={["About", "Features", "Works", "Career"]} />
          <FooterCol title="HELP" items={["Customer Support", "Delivery Details", "Terms & Conditions", "Privacy Policy"]} />
          <FooterCol title="RESOURCES" items={["Free eBooks", "Development Tutorial", "How to - Blog", "Youtube Playlist"]} />
        </div>

        <div className="border-t pt-6 text-sm text-black/60 flex justify-between">
          <p>Shop.co © 2000–2023, All Rights Reserved</p>
          <p>Payments</p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, items }) {
  return (
    <div>
      <h5 className="font-semibold mb-4">{title}</h5>
      <ul className="space-y-2 text-sm text-black/60">
        {items.map((i) => (
          <li key={i}>{i}</li>
        ))}
      </ul>
    </div>
  );
}
