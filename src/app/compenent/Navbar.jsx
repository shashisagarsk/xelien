"use client";
import { useState, useRef, useEffect } from "react";
import { Menu, X, ChevronDown, Search, User, ShoppingBag } from "lucide-react";
import Link from "next/link";
export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false); // mobile menu
  const [openDropdown, setOpenDropdown] = useState(null); // both desktop + mobile
  const dropdownRef = useRef(null);

  const toggleDropdown = (menu) => {
    setOpenDropdown((prev) => (prev === menu ? null : menu));
  };

  // Close dropdowns when clicking outside
  useEffect(() => {
    function handleClickOutside(e) {
      if (!dropdownRef.current) return;
      if (!dropdownRef.current.contains(e.target)) {
        setOpenDropdown(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Optional: close mobile menu when resizing up to desktop
  useEffect(() => {
    function handleResize() {
      if (window.innerWidth >= 768) {
        setIsOpen(false);
      }
    }
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Shared link classes: no underline by default, on hover thin underline, on active (click) slightly thicker
  // Tailwind: decoration-1 (thin) and decoration-2 (slightly thicker). We add decoration-white to control color.
  const linkBase =
    "transition-all duration-150 text-gray-400 hover:text-white active:text-white decoration-white hover:underline decoration-1 active:decoration-2 underline-offset-4 cursor-pointer";

  const iconBase =
    "transition-opacity duration-200 opacity-80 hover:opacity-100 cursor-pointer";

  return (
    <nav className="bg-black text-white sticky top-0 w-full z-50 shadow">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Mobile Layout: Hamburger - Logo - Icons */}
          <div className="md:hidden flex items-center justify-between w-full">
            {/* Mobile Hamburger - Left */}
            <button
              onClick={() => setIsOpen((s) => !s)}
              aria-label="Toggle menu"
              className="cursor-pointer text-gray-400 hover:text-white transition-colors duration-200"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            {/* Mobile Logo - Center */}
            <div className="flex-shrink-0">
              <Link href="/" aria-label="Home" className="inline-block">
                <video
                  src="/logo.mp4"
                  width={220}
                  height={88}
                  className="object-contain w-28 h-11"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="auto"
                  aria-hidden={false}
                />
              </Link>
            </div>

            {/* Mobile Icons - Right */}
            <div className="flex items-center space-x-4">
              <Search className={`${iconBase}`} size={20} />
              <ShoppingBag className={`${iconBase}`} size={20} />
            </div>
          </div>

          {/* Desktop Layout */}
          <div className="hidden md:flex items-center w-full">
            {/* Desktop Logo */}
            <div className="flex-shrink-0">
              <a href="/" aria-label="Home" className="inline-block">
                <video
                  src="/logo.mp4"
                  width={220}
                  height={88}
                  className="object-contain w-36 h-12"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="auto"
                  aria-hidden={false}
                />
              </a>
            </div>

            {/* Desktop Menu */}
            <div className="flex space-x-8 items-center ml-8" ref={dropdownRef}>
              <Link href="/" className={linkBase}>
                Home
              </Link>

              {/* Shop by Category */}
              <div className="relative">
                <button
                  aria-expanded={openDropdown === "category"}
                  onClick={() => toggleDropdown("category")}
                  className={`${linkBase} flex items-center gap-1 focus:outline-none`}
                >
                  <span>Shop by Category</span>
                  <ChevronDown
                    size={16}
                    className={`transition-transform duration-200 ${
                      openDropdown === "category" ? "rotate-180" : ""
                    } ${iconBase}`}
                  />
                </button>

                {openDropdown === "category" && (
                  <div className="absolute left-0 mt-2 py-2 w-48 border border-gray-800 bg-black shadow-md">
                    <Link
                      href="/product-collections/t-shirts"
                      className="block py-1 px-4 hover:bg-gray-900 hover:underline decoration-white decoration-1 active:decoration-2 underline-offset-4 text-gray-400 hover:text-white cursor-pointer"
                    >
                      T-Shirt
                    </Link>

                    <Link
                      href="/product-collections/denim"
                      className="block py-1 px-4 hover:bg-gray-900 hover:underline decoration-white decoration-1 active:decoration-2 underline-offset-4 text-gray-400 hover:text-white cursor-pointer"
                    >
                      Denim
                    </Link>

                    <Link
                      href="/product-collections/bottoms"
                      className="block py-1 px-4 hover:bg-gray-900 hover:underline decoration-white decoration-1 active:decoration-2 underline-offset-4 text-gray-400 hover:text-white cursor-pointer"
                    >
                      Bottoms
                    </Link>

                    <Link
                      href="/product-collections/shakets"
                      className="block py-1 px-4 hover:bg-gray-900 hover:underline decoration-white decoration-1 active:decoration-2 underline-offset-4 text-gray-400 hover:text-white cursor-pointer"
                    >
                      Shakets
                    </Link>

                    <Link
                      href="/product-collections/co-ords"
                      className="block py-1 px-4 hover:bg-gray-900 hover:underline decoration-white decoration-1 active:decoration-2 underline-offset-4 text-gray-400 hover:text-white cursor-pointer"
                    >
                      Co-Ords
                    </Link>

                    <Link
                      href="/product-collections/sweatshirts"
                      className="block py-1 px-4 hover:bg-gray-900 hover:underline decoration-white decoration-1 active:decoration-2 underline-offset-4 text-gray-400 hover:text-white cursor-pointer"
                    >
                      Sweatshirts
                    </Link>

                    <Link
                      href="/product-collections/bags"
                      className="block py-1 px-4 hover:bg-gray-900 hover:underline decoration-white decoration-1 active:decoration-2 underline-offset-4 text-gray-400 hover:text-white cursor-pointer"
                    >
                      Bags
                    </Link>
                  </div>
                )}
              </div>

              {/* Shop by Collection */}
              <div className="relative">
                <button
                  aria-expanded={openDropdown === "collection"}
                  onClick={() => toggleDropdown("collection")}
                  className={`${linkBase} flex items-center gap-1 focus:outline-none`}
                >
                  <span>Shop by Collection</span>
                  <ChevronDown
                    size={16}
                    className={`transition-transform duration-200 ${
                      openDropdown === "collection" ? "rotate-180" : ""
                    } ${iconBase}`}
                  />
                </button>

                {openDropdown === "collection" && (
                  <div className="absolute left-0 mt-2 py-2 w-48 border border-gray-800 bg-black shadow-md">
                    <Link
                      href="product-collections/new-arrivals"
                      className="block px-4 py-2 hover:bg-gray-900 hover:underline decoration-white decoration-1 active:decoration-2 underline-offset-4 text-gray-400 hover:text-white cursor-pointer"
                    >
                      New Arrivals
                    </Link>
                    <Link
                      href="product-collections/sale"
                      className="block px-4 py-2 hover:bg-gray-900 hover:underline decoration-white decoration-1 active:decoration-2 underline-offset-4 text-gray-400 hover:text-white cursor-pointer"
                    >
                      Sale
                    </Link>
                    <Link
                      href="product-collections/best-sellers"
                      className="block px-4 py-2 hover:bg-gray-900 hover:underline decoration-white decoration-1 active:decoration-2 underline-offset-4 text-gray-400 hover:text-white cursor-pointer"
                    >
                      Best Sellers
                    </Link>
                  </div>
                )}
              </div>

              <Link href="contact" className={linkBase}>
                Contact Us
              </Link>
              <Link href="return-policy" className={linkBase}>
                Return Policy
              </Link>
            </div>
          </div>

          {/* Desktop Right Side Icons */}
          <div className="hidden md:flex items-center space-x-6 ml-auto">
            <Search className={iconBase} />
            <User className={iconBase} />
            <ShoppingBag className={iconBase} />
          </div>
        </div>
      </div>

      {/* Mobile Menu - Overlay that slides down */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-black px-4 pb-4 space-y-2 border-t border-gray-800 shadow-lg z-50 animate-in slide-in-from-top duration-200">
          <Link
            href="/"
            className="block py-3 text-gray-400 hover:text-white hover:underline decoration-white decoration-1 active:decoration-2 underline-offset-4 cursor-pointer transition-colors duration-200"
          >
            Home
          </Link>

          {/* Shop by Category */}
          <div>
            <button
              className="w-full text-left py-3 flex justify-between items-center cursor-pointer text-gray-400 hover:text-white transition-colors duration-200"
              onClick={() => toggleDropdown("category")}
            >
              <span>Shop by Category</span>
              <ChevronDown
                size={16}
                className={`${
                  openDropdown === "category" ? "rotate-180" : ""
                } transition-transform duration-200 ${iconBase}`}
              />
            </button>
            {openDropdown === "category" && (
              <div className="pl-4 space-y-1 animate-in slide-in-from-top duration-150">
                <Link
                  href="#"
                  className="block py-2 text-gray-400 hover:text-white hover:underline decoration-white decoration-1 active:decoration-2 underline-offset-4 cursor-pointer"
                >
                  T-Shirt
                </Link>
                <Link
                  href="#"
                  className="block py-2 text-gray-400 hover:text-white hover:underline decoration-white decoration-1 active:decoration-2 underline-offset-4 cursor-pointer"
                >
                  Denim
                </Link>
                <Link
                  href="#"
                  className="block py-2 text-gray-400 hover:text-white hover:underline decoration-white decoration-1 active:decoration-2 underline-offset-4 cursor-pointer"
                >
                  Bottoms
                </Link>
                <Link
                  href="#"
                  className="block py-2 text-gray-400 hover:text-white hover:underline decoration-white decoration-1 active:decoration-2 underline-offset-4 cursor-pointer"
                >
                  Shackets
                </Link>
                <Link
                  href="#"
                  className="block py-2 text-gray-400 hover:text-white hover:underline decoration-white decoration-1 active:decoration-2 underline-offset-4 cursor-pointer"
                >
                  Co-Ords
                </Link>
                <Link
                  href="#"
                  className="block py-2 text-gray-400 hover:text-white hover:underline decoration-white decoration-1 active:decoration-2 underline-offset-4 cursor-pointer"
                >
                  Sweatshirts
                </Link>
                <Link
                  href="#"
                  className="block py-2 text-gray-400 hover:text-white hover:underline decoration-white decoration-1 active:decoration-2 underline-offset-4 cursor-pointer"
                >
                  Bags
                </Link>
              </div>
            )}
          </div>

          {/* Shop by Collection */}
          <div>
            <button
              className="w-full text-left py-3 flex justify-between items-center cursor-pointer text-gray-400 hover:text-white transition-colors duration-200"
              onClick={() => toggleDropdown("collection")}
            >
              <span>Shop by Collection</span>
              <ChevronDown
                size={16}
                className={`${
                  openDropdown === "collection" ? "rotate-180" : ""
                } transition-transform duration-200 ${iconBase}`}
              />
            </button>
            {openDropdown === "collection" && (
              <div className="pl-4 space-y-1 animate-in slide-in-from-top duration-150">
                <Link
                  href="new-arrivals"
                  className="block py-2 text-gray-400 hover:text-white hover:underline decoration-white decoration-1 active:decoration-2 underline-offset-4 cursor-pointer"
                >
                  New Arrivals
                </Link>
                <Link
                  href="sale"
                  className="block py-2 text-gray-400 hover:text-white hover:underline decoration-white decoration-1 active:decoration-2 underline-offset-4 cursor-pointer"
                >
                  Sale
                </Link>
                <Link
                  href="best-sellers"
                  className="block py-2 text-gray-400 hover:text-white hover:underline decoration-white decoration-1 active:decoration-2 underline-offset-4 cursor-pointer"
                >
                  Best Sellers
                </Link>
              </div>
            )}
          </div>

          <Link
            href="contact"
            className="block py-3 text-gray-400 hover:text-white hover:underline decoration-white decoration-1 active:decoration-2 underline-offset-4 cursor-pointer transition-colors duration-200"
          >
            Contact Us
          </Link>
          <Link
            href="return-policy"
            className="block py-3 text-gray-400 hover:text-white hover:underline decoration-white decoration-1 active:decoration-2 underline-offset-4 cursor-pointer transition-colors duration-200"
          >
            Return Policy
          </Link>

          {/* Login Button in Mobile Menu */}
          <div className="pt-4 border-t border-gray-800">
            <button className="w-full px-4 py-3 text-black bg-white bg-opacity-20 hover:bg-opacity-30 rounded-md transition-all duration-200 border border-white border-opacity-30">
              Log in
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
