export default function Footer() {
  return (
    <footer className="py-12 border-t">
      <div className="max-w-7xl mx-auto px-4 text-sm text-muted grid md:grid-cols-4 gap-6">
        <div>
          <h3 className="text-black font-bold text-xl mb-2">SHOP.CO</h3>
          <p>We have clothes that suits your style.</p>
        </div>

        <div>
          <h4 className="font-semibold text-black mb-2">Company</h4>
          <p>About</p>
          <p>Career</p>
        </div>

        <div>
          <h4 className="font-semibold text-black mb-2">Help</h4>
          <p>Customer Support</p>
          <p>Terms & Conditions</p>
        </div>

        <div>
          <h4 className="font-semibold text-black mb-2">Resources</h4>
          <p>Free eBooks</p>
          <p>Youtube Playlist</p>
        </div>
      </div>

      <p className="text-center text-xs mt-8 text-muted">
        Shop.co © 2000–2023, All Rights Reserved
      </p>
    </footer>
  );
}
