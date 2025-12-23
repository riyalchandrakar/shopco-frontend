import ArrowDown from "../assets/icons/arrow-down.svg";
import CartIcon from "../assets/icons/cart.svg";
import UserIcon from "../assets/icons/user.svg";
import SearchIcon from "../assets/icons/search.svg";
import SearchIcon2 from "../assets/icons/search2.svg";
import MenuIcon from "../assets/icons/menu.svg";

export default function Navbar() {
  return (
    <header className="border-b border-border">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center">

        {/* Mobile & Tablet Menu */}
        <button className="lg:hidden">
          <img src={MenuIcon} alt="Menu" className="w-6 h-6" />
        </button>

        {/* Logo */}
        <h1 className="text-2xl font-extrabold mx-auto md:mx-0 md:ml-4 lg:ml-0">
           SHOP.CO
        </h1>


        {/* Desktop Nav (ONLY lg+) */}
        <nav className="hidden lg:flex gap-6 text-sm items-center ml-12">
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

          {/* Mobile + Tablet Search Icon */}
          <button className="lg:hidden">
            <img src={SearchIcon2} alt="Search" className="w-5 h-5" />
          </button>

          {/* Desktop Search (ONLY lg+) */}
          <div className="relative hidden lg:block w-[620px]">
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

          {/* User (ONLY desktop) */}
          <button >
            <img src={UserIcon} alt="User" className="w-5 h-5" />
          </button>

        </div>
      </div>
    </header>
  );
}
