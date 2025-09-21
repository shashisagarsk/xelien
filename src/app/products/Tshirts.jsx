"use client";
import Image from "next/image";

export default function CollectionPage() {
  return (
    <section className="bg-gray-100 px-4 py-10">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Women's Collection */}
        <div className="relative group overflow-hidden rounded-lg shadow-lg">
          <Image
            src="/womens.jpg" // replace with your image path
            alt="Women's Collection"
            width={600}
            height={400}
            className="w-full h-full object-cover transform group-hover:scale-105 transition duration-500"
          />
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <h2 className="text-white text-2xl md:text-3xl font-bold">
              Women&apos;s{" "}
              <span className="block italic text-pink-400">Collection</span>
            </h2>
          </div>
        </div>

        {/* Main Center Collection */}
        <div className="relative group overflow-hidden rounded-lg shadow-lg md:row-span-2">
          <Image
            src="/main.jpg" // replace with your image path
            alt="New Collection"
            width={600}
            height={800}
            className="w-full h-full object-cover transform group-hover:scale-105 transition duration-500"
          />
          <div className="absolute inset-0 flex items-center justify-center px-6">
            <h2 className="text-black text-3xl md:text-5xl font-extrabold text-center leading-tight">
              Check Out Our <br /> New Collection
            </h2>
          </div>
        </div>

        {/* Men's Collection */}
        <div className="relative group overflow-hidden rounded-lg shadow-lg">
          <Image
            src="/mens.jpg" // replace with your image path
            alt="Men's Collection"
            width={600}
            height={400}
            className="w-full h-full object-cover transform group-hover:scale-105 transition duration-500"
          />
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <h2 className="text-white text-2xl md:text-3xl font-bold">
              Men&apos;s{" "}
              <span className="block italic text-yellow-400">Collection</span>
            </h2>
          </div>
        </div>
      </div>
    </section>
  );
}
