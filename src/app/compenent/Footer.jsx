"use client";
import React from "react";
import dynamic from "next/dynamic";
import { Instagram, Twitter, Facebook, Youtube } from "lucide-react";

// client-only newsletter (prevent SSR of the input)
const NewsletterForm = dynamic(() => import("./NewsletterForm"), { ssr: false });

export default function Footer() {
  const linkBase = "text-gray-300 hover:text-white transition-colors duration-150 cursor-pointer";

  return (
    <footer className="bg-black text-gray-300 pt-12 pb-8 border-t border-gray-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand + About */}
          <div>
            <a href="/" aria-label="Home" className="inline-block" rel="noopener">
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
            </a>

            <p className="text-sm text-gray-400 max-w-xs mt-3">
              Curated streetwear and accessories — thoughtfully crafted, ready to
              wear. Free shipping on orders over ₹X00 (adjust as needed).
            </p>

            <div className="mt-4 flex items-center gap-3">
              <a href="#" aria-label="Instagram" className="p-2 rounded-md hover:bg-white/6 transition" rel="noopener">
                <Instagram size={18} className="text-gray-300" />
              </a>
              <a href="#" aria-label="Twitter" className="p-2 rounded-md hover:bg-white/6 transition" rel="noopener">
                <Twitter size={18} className="text-gray-300" />
              </a>
              <a href="#" aria-label="Facebook" className="p-2 rounded-md hover:bg-white/6 transition" rel="noopener">
                <Facebook size={18} className="text-gray-300" />
              </a>
              <a href="#" aria-label="YouTube" className="p-2 rounded-md hover:bg-white/6 transition" rel="noopener">
                <Youtube size={18} className="text-gray-300" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-medium mb-3">Shop</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className={linkBase}>T-Shirts</a></li>
              <li><a href="#" className={linkBase}>Denim</a></li>
              <li><a href="#" className={linkBase}>Bottoms</a></li>
              <li><a href="#" className={linkBase}>Co-ords</a></li>
              <li><a href="#" className={linkBase}>Bags</a></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-white font-medium mb-3">Support</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className={linkBase}>Contact Us</a></li>
              <li><a href="#" className={linkBase}>Return Policy</a></li>
              <li><a href="#" className={linkBase}>Shipping Info</a></li>
              <li><a href="#" className={linkBase}>Size Guide</a></li>
              <li><a href="#" className={linkBase}>Terms &amp; Privacy</a></li>
            </ul>
          </div>

          {/* Newsletter (client-only) */}
          <div>
            <h3 className="text-white font-medium mb-3">Join our newsletter</h3>
            <p className="text-sm text-gray-400 mb-4">
              Get early access to drops, exclusive offers and behind-the-scenes.
            </p>

            <NewsletterForm />
          </div>
        </div>

        {/* bottom row */}
        <div className="mt-10 border-t border-gray-800 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500">© {new Date().getFullYear()} YourBrandName. All rights reserved.</p>

          <div className="flex items-center gap-4 text-sm">
            <a href="#" className="text-gray-400 hover:text-white transition" rel="noopener">Privacy</a>
            <span className="hidden md:inline-block">•</span>
            <a href="#" className="text-gray-400 hover:text-white transition" rel="noopener">Terms</a>
            <span className="hidden md:inline-block">•</span>
            <a href="#" className="text-gray-400 hover:text-white transition" rel="noopener">Accessibility</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
