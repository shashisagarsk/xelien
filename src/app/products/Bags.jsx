"use client";
import React, { useState } from "react";
import { Star, ShoppingCart, Heart, Plus, Minus, X } from "lucide-react";
import { useCart } from "../contexts/CartContext";

const Bags = () => {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [favorites, setFavorites] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [showWishlist, setShowWishlist] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("featured");

  const {
    cart,
    wishlist,
    addToCart,
    removeFromCart,
    updateQuantity,
    addToWishlist,
    removeFromWishlist,
    getTotalPrice,
  } = useCart();

  // Sample bag product data
  const bagProducts = [
    {
      id: 1,
      name: "Classic Leather Tote",
      price: 150,
      originalPrice: 200,
      image:
        "https://images.unsplash.com/photo-1584916201218-64e5d7b77eee?w=400&h=600&fit=crop",
      category: "tote",
      rating: 4.7,
      reviews: 210,
      colors: ["Brown", "Black", "Tan"],
      description: "Spacious tote bag with premium leather finish",
      features: ["100% Leather", "Zipper Closure", "Shoulder Straps"],
    },
    {
      id: 2,
      name: "Minimalist Backpack",
      price: 120,
      originalPrice: 150,
      image:
        "https://images.unsplash.com/photo-1512499617640-c2f999098e94?w=400&h=600&fit=crop",
      category: "backpack",
      rating: 4.8,
      reviews: 340,
      colors: ["Black", "Grey", "Navy"],
      description: "Durable backpack with multiple compartments",
      features: ["Water Resistant", "Laptop Sleeve", "Adjustable Straps"],
    },
    {
      id: 3,
      name: "Crossbody Messenger",
      price: 95,
      originalPrice: 120,
      image:
        "https://images.unsplash.com/photo-1585238342028-3a1c6f21a2ff?w=400&h=600&fit=crop",
      category: "crossbody",
      rating: 4.6,
      reviews: 145,
      colors: ["Tan", "Black"],
      description: "Compact messenger bag for everyday essentials",
      features: ["Adjustable Strap", "Magnetic Closure", "Lightweight"],
    },
    {
      id: 4,
      name: "Travel Duffel",
      price: 180,
      originalPrice: 220,
      image:
        "https://www.google.com/imgres?q=img%20prodcut%20img%20bag&imgurl=https%3A%2F%2Frukminim2.flixcart.com%2Fimage%2F480%2F640%2Fxif0q%2Fbackpack%2Fa%2Fv%2Fe%2F-original-imahfskm3yvmddkg.jpeg%3Fq%3D90&imgrefurl=https%3A%2F%2Fwww.flipkart.com%2Furban-carrier-boys-girls-college-bags-largest-selling-product-online-market-place-45-l-laptop-backpack%2Fp%2Fitm95922b7a8799b&docid=fGi3OcPqsh-7pM&tbnid=V2WUD-HZK3QIxM&vet=12ahUKEwil67vng-2PAxV5afUHHVb0IC8QM3oECCEQAA..i&w=480&h=640&hcb=2&ved=2ahUKEwil67vng-2PAxV5afUHHVb0IC8QM3oECCEQAA",
      category: "duffel",
      rating: 4.9,
      reviews: 98,
      colors: ["Black", "Olive", "Blue"],
      description: "Spacious duffel bag for weekend getaways",
      features: ["Large Capacity", "Shoulder Strap", "Durable Canvas"],
    },
    {
      id: 5,
      name: "Evening Clutch",
      price: 70,
      originalPrice: 95,
      image:
        "https://images.unsplash.com/photo-1622604067229-0fede52b2197?w=400&h=600&fit=crop",
      category: "clutch",
      rating: 4.5,
      reviews: 120,
      colors: ["Gold", "Silver", "Black"],
      description: "Elegant clutch for special occasions",
      features: ["Metallic Finish", "Magnetic Closure", "Compact Size"],
    },
  ];

  const categories = [
    { id: "all", name: "All Bags", count: bagProducts.length },
    {
      id: "tote",
      name: "Tote Bags",
      count: bagProducts.filter((p) => p.category === "tote").length,
    },
    {
      id: "backpack",
      name: "Backpacks",
      count: bagProducts.filter((p) => p.category === "backpack").length,
    },
    {
      id: "crossbody",
      name: "Crossbody",
      count: bagProducts.filter((p) => p.category === "crossbody").length,
    },
    {
      id: "duffel",
      name: "Duffel Bags",
      count: bagProducts.filter((p) => p.category === "duffel").length,
    },
    {
      id: "clutch",
      name: "Clutches",
      count: bagProducts.filter((p) => p.category === "clutch").length,
    },
  ];

  const filteredProducts = bagProducts
    .filter(
      (product) =>
        selectedCategory === "all" || product.category === selectedCategory
    )
    .filter((product) =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      switch (sortBy) {
        case "price-low":
          return a.price - b.price;
        case "price-high":
          return b.price - a.price;
        case "rating":
          return b.rating - a.rating;
        case "newest":
          return b.id - a.id;
        default:
          return 0;
      }
    });

  const toggleFavorite = (productId) => {
    setFavorites((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const toggleWishlist = (product) => {
    if (wishlist.find((i) => i.id === product.id)) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  const getWishlistProducts = () => {
    if (!wishlist || wishlist.length === 0) return [];
    if (typeof wishlist[0] === "number") {
      return bagProducts.filter((p) => wishlist.includes(p.id));
    }
    return wishlist;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Hero Section */}
      <div className="relative h-96 bg-gradient-to-r from-indigo-900 via-blue-900 to-slate-900 overflow-hidden">
        <div className="absolute inset-0 bg-black bg-opacity-30"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-indigo-600/20"></div>
        <div className="relative z-10 flex items-center justify-center h-full text-center text-white px-4">
          <div>
            <h1 className="text-6xl font-bold mb-4 tracking-tight">
              XELIEN
              <span className="block text-3xl font-light text-blue-200 mt-2">
                Bag Collection
              </span>
            </h1>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto leading-relaxed">
              Explore our curated range of premium bags designed for style and
              functionality.
            </p>
            <button className="mt-8 bg-white text-slate-900 px-8 py-3 rounded-full font-semibold hover:bg-blue-50 transition-colors duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 cursor-pointer">
              Shop Bags
            </button>
          </div>
        </div>
      </div>

      {/* Products Section */}
      <div className="container mx-auto px-4 py-12 max-w-7xl">
        {/* Filters & Sorting */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-4 py-2 rounded-full font-medium transition-all duration-300 ${
                  selectedCategory === category.id
                    ? "bg-indigo-600 text-white shadow-lg"
                    : "bg-white text-slate-700 hover:bg-slate-100 shadow-md"
                } cursor-pointer`}
              >
                {category.name} ({category.count})
              </button>
            ))}
          </div>

          <div className="flex items-center space-x-4">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="border rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500"
            >
              <option value="featured">Featured</option>
              <option value="newest">Newest</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
            <span className="text-slate-600">
              {filteredProducts.length} bags found
            </span>
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => {
            const isFav = favorites.includes(product.id);
            const inWishlist = !!(
              wishlist &&
              wishlist.find((i) =>
                typeof i === "number" ? i === product.id : i.id === product.id
              )
            );
            return (
              <div
                key={product.id}
                className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden transform hover:-translate-y-2"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700 cursor-pointer"
                  />
                  <div className="absolute top-4 left-4 right-4 flex justify-between">
                    {product.originalPrice > product.price && (
                      <div className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                        SALE
                      </div>
                    )}
                    <button
                      onClick={() => toggleFavorite(product.id)}
                      className={`p-2 rounded-full transition-all duration-300 ${
                        isFav
                          ? "bg-red-500 text-white"
                          : "bg-white/80 text-slate-600 hover:bg-white"
                      } cursor-pointer`}
                    >
                      <Heart
                        className={`w-4 h-4 ${
                          isFav ? "fill-current text-white" : ""
                        }`}
                        fill={isFav ? "currentColor" : "none"}
                      />
                    </button>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-lg text-slate-800 mb-2">
                    {product.name}
                  </h3>
                  <p className="text-slate-600 text-sm mb-3">
                    {product.description}
                  </p>
                  <div className="flex items-center mb-3">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < Math.floor(product.rating)
                            ? "text-yellow-400 fill-current"
                            : "text-gray-300"
                        }`}
                      />
                    ))}
                    <span className="ml-2 text-sm text-slate-600">
                      ({product.reviews})
                    </span>
                  </div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-2">
                      <span className="text-xl font-bold text-slate-800">
                        ${product.price}
                      </span>
                      {product.originalPrice > product.price && (
                        <span className="text-sm text-slate-500 line-through">
                          ${product.originalPrice}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1 mb-3">
                    {product.colors.map((color) => (
                      <span
                        key={color}
                        className="px-2 py-1 bg-slate-100 text-slate-700 rounded text-xs"
                      >
                        {color}
                      </span>
                    ))}
                  </div>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => addToCart(product)}
                      className="flex-1 bg-indigo-600 text-white py-2 rounded-lg font-semibold hover:bg-indigo-700 transition-colors duration-300 flex items-center justify-center space-x-1 cursor-pointer"
                    >
                      <ShoppingCart className="w-4 h-4" />
                      <span className="text-sm">Add to Cart</span>
                    </button>
                    <button
                      onClick={() => toggleWishlist(product)}
                      className={`p-2 rounded-lg border transition-all duration-300 ${
                        inWishlist
                          ? "border-red-500 text-red-500 bg-red-50"
                          : "border-slate-300 text-slate-600 hover:border-red-500 hover:text-red-500"
                      } cursor-pointer`}
                    >
                      <Heart
                        className={`w-4 h-4 ${inWishlist ? "fill-current" : ""}`}
                        fill={inWishlist ? "currentColor" : "none"}
                      />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Bags;
