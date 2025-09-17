"use client";
import { useState } from "react";
import { Menu, X, ChevronDown, Search, User, ShoppingBag } from "lucide-react";
import Image from "next/image";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null); // for mobile

  const toggleDropdown = (menu) => {
    setOpenDropdown(openDropdown === menu ? null : menu);
  };

  return (
    <nav className="bg-black text-white sticky top-0 w-full z-50 shadow">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo with Image */}
          <div className="flex-shrink-0">
            <Image
              src="/XELIENArtboard 82@2x-8.png" // <- apna logo image public folder me daal dena
              alt="XELIEN Logo"
              width={120}
              height={50}
              priority
            />
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 items-center">
            <a href="#" className="hover:underline">Home</a>

            {/* Shop by Category */}
            <div className="relative group">
              <button className="flex items-center gap-1 hover:underline">
                Shop by Category <ChevronDown size={16} />
              </button>
              {/* stays open while hover */}
              <div className="absolute left-0 hidden group-hover:block bg-black mt-2 py-2 w-48 border border-gray-800 group-hover:animate-fadeIn">
                <a href="#" className="block py-1 px-4 hover:bg-gray-900">T-Shirt</a>
                <a href="#" className="block py-1 px-4 hover:bg-gray-900">Denim</a>
                <a href="#" className="block py-1 px-4 hover:bg-gray-900">Bottoms</a>
                <a href="#" className="block py-1 px-4 hover:bg-gray-900">Shakets</a>
                <a href="#" className="block py-1 px-4 hover:bg-gray-900">Co-Ords</a>
                <a href="#" className="block py-1 px-4 hover:bg-gray-900">Sweatshirts</a>
                <a href="#" className="block py-1 px-4 hover:bg-gray-900">Bags</a>
              </div>
            </div>

            {/* Shop by Collection */}
            <div className="relative group">
              <button className="flex items-center gap-1 hover:underline">
                Shop by Collection <ChevronDown size={16} />
              </button>
              <div className="absolute left-0 hidden group-hover:block bg-black mt-2 py-2 w-48 border border-gray-800">
                <a href="#" className="block px-4 py-2 hover:bg-gray-900">New Arrivals</a>
                <a href="#" className="block px-4 py-2 hover:bg-gray-900">Sale</a>
                <a href="#" className="block px-4 py-2 hover:bg-gray-900">Best Sellers</a>
              </div>
            </div>

            <a href="#" className="hover:underline">Contact Us</a>
            <a href="#" className="hover:underline">Return Policy</a>
          </div>

          {/* Right Side Icons */}
          <div className="hidden md:flex items-center space-x-6">
            <Search className="cursor-pointer hover:text-gray-300" />
            <User className="cursor-pointer hover:text-gray-300" />
            <ShoppingBag className="cursor-pointer hover:text-gray-300" />
          </div>

          {/* Mobile Hamburger */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-black px-4 pb-4 space-y-2 border-t border-gray-800">
          <a href="#" className="block py-2 hover:text-gray-300">Home</a>

          {/* Shop by Category */}
          <div>
            <button
              className="w-full text-left py-2 flex justify-between items-center"
              onClick={() => toggleDropdown("category")}
            >
              Shop by Category <ChevronDown size={16} />
            </button>
            {openDropdown === "category" && (
              <div className="pl-4 space-y-1">
                <a href="#" className="block py-1 hover:text-gray-300">T-Shirt</a>
                <a href="#" className="block py-1 hover:text-gray-300">Denim</a>
                <a href="#" className="block py-1 hover:text-gray-300">Bottoms</a>
                <a href="#" className="block py-1 hover:text-gray-300">Shakets</a>
                <a href="#" className="block py-1 hover:text-gray-300">Co-Ords</a>
                <a href="#" className="block py-1 hover:text-gray-300">Sweatshirts</a>
                <a href="#" className="block py-1 hover:text-gray-300">Bags</a>
              </div>
            )}
          </div>

          {/* Shop by Collection */}
          <div>
            <button
              className="w-full text-left py-2 flex justify-between items-center"
              onClick={() => toggleDropdown("collection")}
            >
              Shop by Collection <ChevronDown size={16} />
            </button>
            {openDropdown === "collection" && (
              <div className="pl-4 space-y-1">
                <a href="#" className="block py-1 hover:text-gray-300">New Arrivals</a>
                <a href="#" className="block py-1 hover:text-gray-300">Sale</a>
                <a href="#" className="block py-1 hover:text-gray-300">Best Sellers</a>
              </div>
            )}
          </div>

          <a href="#" className="block py-2 hover:text-gray-300">Contact Us</a>
          <a href="#" className="block py-2 hover:text-gray-300">Return Policy</a>

          {/* Mobile Icons */}
          <div className="flex space-x-6 pt-2 border-t border-gray-800">
            <Search className="cursor-pointer hover:text-gray-300" />
            <User className="cursor-pointer hover:text-gray-300" />
            <ShoppingBag className="cursor-pointer hover:text-gray-300" />
          </div>
        </div>
      )}
    </nav>
  );
}
