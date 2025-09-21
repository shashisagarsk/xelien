"use client";
import Image from "next/image";
import { ChevronDown, Filter } from "lucide-react";

export default function CoordSetsPage() {
  return (
    <section className="bg-white min-h-screen px-4 py-6">
      {/* Page Title */}
      <h1 className="text-center text-2xl md:text-3xl font-semibold mb-6">
        CO-ORD SETS
      </h1>

      {/* Filter Bar */}
      <div className="w-full bg-gray-50 border rounded-lg px-4 py-3 flex flex-wrap gap-4 justify-between items-center">
        <div className="flex flex-wrap gap-4">
          <button className="flex items-center gap-1 text-gray-700 text-sm">
            Product Type <ChevronDown size={16} />
          </button>
          <button className="flex items-center gap-1 text-gray-700 text-sm">
            Size <ChevronDown size={16} />
          </button>
          <button className="flex items-center gap-1 text-gray-700 text-sm">
            Colour/Variant <ChevronDown size={16} />
          </button>
          <button className="flex items-center gap-1 text-gray-700 text-sm">
            Price Range <ChevronDown size={16} />
          </button>
        </div>
        <button className="flex items-center gap-1 text-gray-700 text-sm">
          <Filter size={16} /> Sort: Popularity
        </button>
      </div>

      {/* Product Grid */}
      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {/* Product Card */}
        <div className="border rounded-lg shadow-sm p-2 relative group hover:shadow-lg transition">
          {/* Discount Badge */}
          <span className="absolute top-2 left-2 bg-red-700 text-white text-xs font-bold px-2 py-1 rounded">
            Extra 50% OFF
          </span>

          <Image
            src="/product1.jpg" // replace with actual product image
            alt="Black Polyester Coat for Women"
            width={300}
            height={400}
            className="w-full h-[350px] object-cover rounded"
          />

          {/* Free Gift Badge */}
          <span className="absolute bottom-24 left-2 bg-white border border-green-500 text-green-600 text-xs px-2 py-1 rounded flex items-center gap-1">
            🎁 Free Gift
          </span>

          {/* Product Info */}
          <div className="mt-3 px-2">
            <h2 className="text-sm font-medium text-gray-800">
              BLACK POLYESTER COAT FOR WOMEN
            </h2>
            <div className="mt-1 flex items-center gap-2">
              <span className="text-lg font-bold text-red-600">₹749</span>
              <span className="line-through text-gray-500 text-sm">₹3,299</span>
              <span className="text-sm text-red-600 font-medium">77% OFF</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
