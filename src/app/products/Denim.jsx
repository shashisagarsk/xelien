"use client"
import React, { useState } from 'react';
import { Star, ShoppingCart, Heart, ChevronDown, Plus, Minus } from 'lucide-react';
import { useCart } from "../contexts/CartContext";

const Denim = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [favorites, setFavorites] = useState([]); // still local (user-specific UI toggle)
  const [showCart, setShowCart] = useState(false);
  const [showWishlist, setShowWishlist] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('featured');
  const [showFilters, setShowFilters] = useState(false);

  // use cart context instead of local cart/wishlist
  const {
    cart,
    wishlist,
    addToCart,
    removeFromCart,
    updateQuantity,
    addToWishlist,
    removeFromWishlist,
    getTotalPrice
  } = useCart();

  // Static denim data (same as you provided)
  const denimProducts = [
    {
      id: 1,
      name: "Classic Blue Jeans",
      price: 89,
      originalPrice: 120,
      image: "https://images.unsplash.com/photo-1541840031508-326b77c9a17e?w=400&h=600&fit=crop",
      category: "jeans",
      rating: 4.8,
      reviews: 324,
      sizes: ["28", "30", "32", "34", "36"],
      colors: ["Blue", "Black", "Grey"],
      description: "Premium cotton blend with perfect stretch",
      features: ["Stretch Denim", "Classic Fit", "5-Pocket Design"]
    },
    {
      id: 2,
      name: "Vintage Denim Jacket",
      price: 135,
      originalPrice: 180,
      image: "https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?w=400&h=600&fit=crop",
      category: "jackets",
      rating: 4.9,
      reviews: 156,
      sizes: ["S", "M", "L", "XL"],
      colors: ["Light Blue", "Dark Blue", "Black"],
      description: "Authentic vintage wash with distressed details",
      features: ["Vintage Wash", "Button Closure", "Chest Pockets"]
    },
    {
      id: 3,
      name: "High-Waisted Shorts",
      price: 65,
      originalPrice: 85,
      image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400&h=600&fit=crop",
      category: "shorts",
      rating: 4.6,
      reviews: 89,
      sizes: ["XS", "S", "M", "L", "XL"],
      colors: ["Blue", "White", "Black"],
      description: "Flattering high-rise cut with frayed hem",
      features: ["High-Rise", "Frayed Hem", "Slim Fit"]
    },
    {
      id: 4,
      name: "Raw Selvedge Jeans",
      price: 245,
      originalPrice: 320,
      image: "https://images.unsplash.com/photo-1542272454315-7ad9ed048a0d?w=400&h=600&fit=crop",
      category: "jeans",
      rating: 4.9,
      reviews: 67,
      sizes: ["29", "31", "33", "35"],
      colors: ["Indigo", "Black"],
      description: "Japanese selvedge denim, unwashed",
      features: ["Selvedge", "Raw Denim", "Japanese Cotton"]
    },
    {
      id: 5,
      name: "Distressed Denim Skirt",
      price: 75,
      originalPrice: 95,
      image: "https://images.unsplash.com/photo-1583496661160-fb5886a13fe7?w=400&h=600&fit=crop",
      category: "skirts",
      rating: 4.7,
      reviews: 143,
      sizes: ["XS", "S", "M", "L"],
      colors: ["Blue", "Black"],
      description: "Edgy distressed details with A-line silhouette",
      features: ["A-Line", "Distressed", "Mini Length"]
    },
    {
      id: 6,
      name: "Oversized Denim Shirt",
      price: 95,
      originalPrice: 125,
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=600&fit=crop",
      category: "shirts",
      rating: 4.5,
      reviews: 201,
      sizes: ["XS", "S", "M", "L", "XL"],
      colors: ["Light Blue", "White", "Indigo"],
      description: "Relaxed fit with classic button-down style",
      features: ["Oversized Fit", "Button Down", "Long Sleeve"]
    },
    {
      id: 7,
      name: "Skinny Black Jeans",
      price: 110,
      originalPrice: 140,
      image: "https://images.unsplash.com/photo-1582418702059-97ebafb35d09?w=400&h=600&fit=crop",
      category: "jeans",
      rating: 4.7,
      reviews: 289,
      sizes: ["26", "28", "30", "32", "34"],
      colors: ["Black", "Grey"],
      description: "Ultra-slim fit with premium stretch",
      features: ["Skinny Fit", "Stretch", "Mid-Rise"]
    },
    {
      id: 8,
      name: "Cropped Denim Jacket",
      price: 120,
      originalPrice: 155,
      image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=600&fit=crop",
      category: "jackets",
      rating: 4.6,
      reviews: 92,
      sizes: ["XS", "S", "M", "L"],
      colors: ["Blue", "White", "Pink"],
      description: "Trendy cropped length with modern styling",
      features: ["Cropped Length", "Modern Cut", "Button Closure"]
    },
    {
      id: 9,
      name: "Bermuda Denim Shorts",
      price: 70,
      originalPrice: 90,
      image: "https://images.unsplash.com/photo-1506629905138-c3d998530e4a?w=400&h=600&fit=crop",
      category: "shorts",
      rating: 4.4,
      reviews: 156,
      sizes: ["S", "M", "L", "XL"],
      colors: ["Blue", "Khaki", "White"],
      description: "Comfortable mid-length with relaxed fit",
      features: ["Mid-Length", "Relaxed Fit", "Cuffed Hem"]
    },
    {
      id: 10,
      name: "Maxi Denim Skirt",
      price: 85,
      originalPrice: 110,
      image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400&h=600&fit=crop",
      category: "skirts",
      rating: 4.8,
      reviews: 78,
      sizes: ["XS", "S", "M", "L", "XL"],
      colors: ["Blue", "Black", "White"],
      description: "Elegant maxi length with side slit",
      features: ["Maxi Length", "Side Slit", "Button Front"]
    },
    {
      id: 11,
      name: "Ripped Boyfriend Jeans",
      price: 125,
      originalPrice: 160,
      image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=400&h=600&fit=crop",
      category: "jeans",
      rating: 4.5,
      reviews: 234,
      sizes: ["26", "28", "30", "32", "34", "36"],
      colors: ["Light Blue", "Medium Blue"],
      description: "Relaxed boyfriend fit with strategic rips",
      features: ["Boyfriend Fit", "Distressed", "Low-Rise"]
    },
    {
      id: 12,
      name: "Denim Vest",
      price: 80,
      originalPrice: 105,
      image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=400&h=600&fit=crop",
      category: "jackets",
      rating: 4.3,
      reviews: 67,
      sizes: ["XS", "S", "M", "L", "XL"],
      colors: ["Blue", "Black", "Grey"],
      description: "Classic sleeveless denim with vintage appeal",
      features: ["Sleeveless", "Button Front", "Chest Pockets"]
    },
  ];

  const categories = [
    { id: 'all', name: 'All Items', count: denimProducts.length },
    { id: 'jeans', name: 'Jeans', count: denimProducts.filter(p => p.category === 'jeans').length },
    { id: 'jackets', name: 'Jackets', count: denimProducts.filter(p => p.category === 'jackets').length },
    { id: 'shorts', name: 'Shorts', count: denimProducts.filter(p => p.category === 'shorts').length },
    { id: 'skirts', name: 'Skirts', count: denimProducts.filter(p => p.category === 'skirts').length },
    { id: 'shirts', name: 'Shirts', count: denimProducts.filter(p => p.category === 'shirts').length }
  ];

  const filteredProducts = denimProducts
    .filter(product => selectedCategory === 'all' || product.category === selectedCategory)
    .filter(product => product.name.toLowerCase().includes(searchTerm.toLowerCase()))
    .sort((a, b) => {
      switch(sortBy) {
        case 'price-low': return a.price - b.price;
        case 'price-high': return b.price - a.price;
        case 'rating': return b.rating - a.rating;
        case 'newest': return b.id - a.id;
        default: return 0;
      }
    });

  const toggleFavorite = (productId) => {
    setFavorites(prev => {
      if (prev.includes(productId)) {
        return prev.filter(id => id !== productId);
      } else {
        return [...prev, productId];
      }
    });
  };

  const toggleWishlist = (product) => {
    if (wishlist.find(i => i.id === product.id)) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  const getWishlistProducts = () => {
    // wishlist in context stores product objects (as your provider does). If you stored IDs instead, adapt accordingly.
    // We support both shapes: if wishlist contains ids, map to denimProducts
    if (!wishlist || wishlist.length === 0) return [];
    if (typeof wishlist[0] === "number") {
      return denimProducts.filter(p => wishlist.includes(p.id));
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
              <span className="block text-3xl font-light text-blue-200 mt-2">Denim Collection</span>
            </h1>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto leading-relaxed">
              Discover premium denim crafted with passion. From classic cuts to contemporary styles.
            </p>
            <button className="mt-8 bg-white text-slate-900 px-8 py-3 rounded-full font-semibold hover:bg-blue-50 transition-colors duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 cursor-pointer">
              Shop Collection
            </button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12 max-w-7xl">
        {/* Filters and Sorting */}
        <div className="mb-8">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div className="flex flex-wrap gap-2">
              {categories.map(category => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`px-4 py-2 rounded-full font-medium transition-all duration-300 ${
                    selectedCategory === category.id
                      ? 'bg-indigo-600 text-white shadow-lg'
                      : 'bg-white text-slate-700 hover:bg-slate-100 shadow-md'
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
                {filteredProducts.length} products found
              </span>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map(product => {
            const isFav = favorites.includes(product.id);
            const inWishlist = !!(wishlist && wishlist.find(i => (typeof i === "number" ? i === product.id : i.id === product.id)));
            return (
              <div key={product.id} className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden transform hover:-translate-y-2">
                <div className="relative overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700 cursor-pointer"
                    onClick={() => { /* optional: open product details */ }}
                    role="button"
                    tabIndex={0}
                  />
                  <div className="absolute top-4 left-4 right-4 flex justify-between">
                    {product.originalPrice > product.price && (
                      <div className="bg-[#898989] text-white px-3 py-1 rounded-full text-sm font-semibold">
                        SALE
                      </div>
                    )}
                    <div className="flex space-x-2">
                      <button
                        onClick={() => toggleFavorite(product.id)}
                        className={`p-2 rounded-full transition-all duration-300 ${isFav ? 'bg-[#898989] text-white' : 'bg-white/80 text-slate-600 hover:bg-white' } cursor-pointer`}
                        aria-pressed={isFav}
                        aria-label={isFav ? "Remove favorite" : "Add favorite"}
                      >
                        <Heart className={`w-4 h-4 ${isFav ? 'fill-current text-white' : ''}`} fill={isFav ? "currentColor" : "none"} />
                      </button>
                    </div>
                  </div>
                </div>

                <div className="p-5">
                  <h3 className="font-bold text-lg text-slate-800 mb-2">{product.name}</h3>
                  <p className="text-slate-600 text-sm mb-3">{product.description}</p>

                  <div className="flex items-center mb-3">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
                        />
                      ))}
                    </div>
                    <span className="ml-2 text-sm text-slate-600">({product.reviews})</span>
                  </div>

                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-2">
                      <span className="text-xl font-bold text-slate-800">${product.price}</span>
                      {product.originalPrice > product.price && (
                        <span className="text-sm text-slate-500 line-through">${product.originalPrice}</span>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1 mb-3">
                    {product.colors.slice(0, 3).map(color => (
                      <span key={color} className="px-2 py-1 bg-slate-100 text-slate-700 rounded text-xs">
                        {color}
                      </span>
                    ))}
                  </div>

                  <div className="flex space-x-2">
                    <button
                      onClick={() => addToCart(product)}
                      className="flex-1 bg-[#898989] text-black py-2 rounded-lg font-semibold hover:bg-[#DDDDDD] transition-colors duration-300 flex items-center justify-center space-x-1 cursor-pointer"
                      aria-label="Add to cart"
                    >
                      <ShoppingCart className="w-4 h-4" />
                      <span className="text-sm">Add to Cart</span>
                    </button>

                    <button
                      onClick={() => toggleWishlist(product)}
                      className={`p-2 rounded-lg border transition-all duration-300 ${inWishlist ? 'border-[#898989] text-[#898989] bg-[#898989]' : 'border-slate-300 text-slate-600 hover:border-white hover:text-[#898989]' } cursor-pointer`}
                      aria-pressed={inWishlist}
                      aria-label={inWishlist ? "Remove from wishlist" : "Add to wishlist"}
                    >
                      <Heart className={`w-4 h-4 ${inWishlist ? 'fill-current' : ''}`} fill={inWishlist ? "currentColor" : "none"} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Features Section */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="text-center p-6 bg-white rounded-2xl shadow-lg">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-lg font-bold text-slate-800 mb-2">Premium Quality</h3>
            <p className="text-slate-600 text-sm">Crafted from finest materials</p>
          </div>

          <div className="text-center p-6 bg-white rounded-2xl shadow-lg">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
              </svg>
            </div>
            <h3 className="text-lg font-bold text-slate-800 mb-2">Free Shipping</h3>
            <p className="text-slate-600 text-sm">On orders over $100</p>
          </div>

          <div className="text-center p-6 bg-white rounded-2xl shadow-lg">
            <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-lg font-bold text-slate-800 mb-2">10-Day Returns</h3>
            <p className="text-slate-600 text-sm">Hassle-free returns</p>
          </div>

          <div className="text-center p-6 bg-white rounded-2xl shadow-lg">
            <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-lg font-bold text-slate-800 mb-2">24/7 Support</h3>
            <p className="text-slate-600 text-sm">Always here to help</p>
          </div>
        </div>
      </div>

      {/* Cart Sidebar */}
      {showCart && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          <div className="absolute inset-0 bg-black bg-opacity-50" onClick={() => setShowCart(false)}></div>
          <div className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-xl">
            <div className="flex flex-col h-full">
              <div className="flex items-center justify-between p-6 border-b">
                <h2 className="text-xl font-bold">Shopping Cart ({cart.reduce((total, item) => total + item.quantity, 0)})</h2>
                <button onClick={() => setShowCart(false)} className="p-2 hover:bg-slate-100 rounded-lg">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6">
                {(!cart || cart.length === 0) ? (
                  <div className="text-center py-8">
                    <ShoppingCart className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                    <p className="text-slate-500">Your cart is empty</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {cart.map(item => (
                      <div key={item.id} className="flex items-center space-x-4 bg-slate-50 p-4 rounded-lg">
                        <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded-lg" />
                        <div className="flex-1">
                          <h3 className="font-semibold text-sm">{item.name}</h3>
                          <p className="text-slate-600 text-sm">${item.price}</p>
                          <div className="flex items-center space-x-2 mt-2">
                            <button
                              onClick={() => updateQuantity(item.id, (item.quantity || 1) - 1)}
                              className="w-6 h-6 bg-slate-200 rounded flex items-center justify-center hover:bg-slate-300 cursor-pointer"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="text-sm font-medium">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.id, (item.quantity || 1) + 1)}
                              className="w-6 h-6 bg-slate-200 rounded flex items-center justify-center hover:bg-slate-300 cursor-pointer"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-[#898989] hover:text-red-700 cursor-pointer"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {cart && cart.length > 0 && (
                <div className="border-t p-6">
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-semibold">Total: ${getTotalPrice().toFixed(2)}</span>
                  </div>
                  <button className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition-colors cursor-pointer">
                    Checkout
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Wishlist Sidebar */}
      {showWishlist && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          <div className="absolute inset-0 bg-black bg-opacity-50" onClick={() => setShowWishlist(false)}></div>
          <div className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-xl">
            <div className="flex flex-col h-full">
              <div className="flex items-center justify-between p-6 border-b">
                <h2 className="text-xl font-bold">Wishlist ({(wishlist && wishlist.length) || 0})</h2>
                <button onClick={() => setShowWishlist(false)} className="p-2 hover:bg-slate-100 rounded-lg">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6">
                {(!wishlist || wishlist.length === 0) ? (
                  <div className="text-center py-8">
                    <Heart className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                    <p className="text-slate-500">Your wishlist is empty</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {getWishlistProducts().map(item => (
                      <div key={item.id} className="flex items-center space-x-4 bg-slate-50 p-4 rounded-lg">
                        <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded-lg" />
                        <div className="flex-1">
                          <h3 className="font-semibold text-sm">{item.name}</h3>
                          <p className="text-slate-600 text-sm">${item.price}</p>
                          <div className="flex items-center mt-2">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`w-3 h-3 ${i < Math.floor(item.rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
                              />
                            ))}
                          </div>
                        </div>
                        <div className="flex flex-col space-y-2">
                          <button
                            onClick={() => {
                              addToCart(item);
                              removeFromWishlist(item.id);
                            }}
                            className="text-xs bg-indigo-600 text-white px-3 py-1 rounded hover:bg-indigo-700 cursor-pointer"
                          >
                            Add to Cart
                          </button>
                          <button
                            onClick={() => removeFromWishlist(item.id)}
                            className="text-xs text-[#898989] hover:text-[#898989] cursor-pointer"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Denim;
