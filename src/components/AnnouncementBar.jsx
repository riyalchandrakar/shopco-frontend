import { useState } from "react";

export default function AnnouncementBar() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div className="bg-black text-white text-xs md:text-sm">
      <div className="max-w-[1440px] mx-auto px-4 py-2 flex items-center justify-center relative">

        {/* Text */}
        <p className="text-center pr-6">
          Sign up and get <span className="font-semibold">20% off</span> your first order.
          <a
            href="#"
            className="underline font-semibold ml-1"
          >
            Sign Up Now
          </a>
        </p>

        {/* Close button */}
        <button
          onClick={() => setVisible(false)}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-white"
          aria-label="Close"
        >
          ✕
        </button>
      </div>
    </div>
  );
}
