import ArrowDown from "../assets/icons/arrow-down.svg";
import CartIcon from "../assets/icons/cart.svg";
import UserIcon from "../assets/icons/user.svg";
import SearchIcon from "../assets/icons/search.svg";

export default function Navbar() {
  return (
    <header className="border-b border-border">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center gap-6">

        {/* Logo */}
        <h1 className="text-2xl font-extrabold">SHOP.CO</h1>

        {/* Nav */}
        <nav className="hidden md:flex gap-6 text-sm items-center ml-12">
          <button className="flex items-center gap-2">
            Shop
            <img src={ArrowDown} alt="" className="w-3 h-3" />
          </button>

          <a>On Sale</a>
          <a>New Arrivals</a>
          <a>Brands</a>
        </nav>

        {/* Right */}
        <div className="ml-auto flex items-center gap-4">

          {/* Search */}
         <div className="relative hidden md:block w-[620px]">
  <img
    src={SearchIcon}
    alt="Search"
    className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 opacity-60"
  />

  <input
    className="w-full bg-secondary pl-11 pr-4 py-2 rounded-full text-sm focus:outline-none"
    placeholder="Search for products..."
  />
</div>

          {/* Cart */}
          <button>
            <img src={CartIcon} alt="Cart" className="w-5 h-5" />
          </button>

          {/* User */}
          <button>
            <img src={UserIcon} alt="User" className="w-5 h-5" />
          </button>

        </div>
      </div>
    </header>
  );
}
