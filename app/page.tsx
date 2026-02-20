import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="border-b border-gray-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center">
              <span className="text-2xl font-bold text-gray-900">StrideLuxe</span>
            </div>
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-8">
                <a href="#" className="text-gray-900 hover:text-gray-600 transition-colors">Men</a>
                <a href="#" className="text-gray-900 hover:text-gray-600 transition-colors">Women</a>
                <a href="#" className="text-gray-900 hover:text-gray-600 transition-colors">Sports</a>
                <a href="#" className="text-gray-900 hover:text-gray-600 transition-colors">Collections</a>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <button className="text-gray-900 hover:text-gray-600 transition-colors">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
              <button className="text-gray-900 hover:text-gray-600 transition-colors">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-gray-900 to-gray-800 text-white">
        <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-8 items-center">
            <div>
              <h1 className="text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
                Step Into Excellence
              </h1>
              <p className="mt-6 text-xl text-gray-300">
                Discover premium footwear crafted for the modern professional. Where style meets comfort, and quality never compromises.
              </p>
              <div className="mt-10 flex flex-col sm:flex-row gap-4">
                <button className="bg-white text-gray-900 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-colors">
                  Shop Now
                </button>
                <button className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-gray-900 transition-colors">
                  View Collections
                </button>
              </div>
            </div>
            <div className="relative h-96 lg:h-[500px]">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-2xl"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-8xl mb-4">👞</div>
                  <p className="text-sm text-gray-300">Premium Collection 2024</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900">Featured Collection</h2>
            <p className="mt-4 text-xl text-gray-600">Handpicked selections for the discerning customer</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { name: "Oxford Classic", price: "$189", category: "Dress Shoes" },
              { name: "Urban Runner", price: "$145", category: "Casual" },
              { name: "Elegance Heel", price: "$165", category: "Women's" },
              { name: "Sport Elite", price: "$199", category: "Athletic" }
            ].map((product, index) => (
              <div key={index} className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300">
                <div className="aspect-square bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                  <span className="text-6xl">👞</span>
                </div>
                <div className="p-6">
                  <p className="text-sm text-gray-500 uppercase tracking-wide">{product.category}</p>
                  <h3 className="text-xl font-semibold text-gray-900 mt-2">{product.name}</h3>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-2xl font-bold text-gray-900">{product.price}</span>
                    <button className="bg-gray-900 text-white px-6 py-2 rounded-full hover:bg-gray-700 transition-colors">
                      Add
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900">Shop by Category</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Men's Collection", subtitle: "Sophisticated & Timeless", icon: "🎩" },
              { name: "Women's Collection", subtitle: "Elegant & Versatile", icon: "👠" },
              { name: "Sports & Active", subtitle: "Performance Driven", icon: "⚡" }
            ].map((category, index) => (
              <div key={index} className="relative group cursor-pointer">
                <div className="aspect-[4/5] bg-gradient-to-br from-gray-900 to-gray-700 rounded-2xl overflow-hidden">
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-all duration-300"></div>
                  <div className="relative h-full flex flex-col items-center justify-center text-white p-8">
                    <span className="text-7xl mb-6">{category.icon}</span>
                    <h3 className="text-3xl font-bold text-center">{category.name}</h3>
                    <p className="mt-3 text-gray-300 text-center">{category.subtitle}</p>
                    <button className="mt-8 bg-white text-gray-900 px-8 py-3 rounded-full font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      Explore
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { 
                icon: "🚚", 
                title: "Free Shipping", 
                description: "On all orders over $150. Fast and reliable delivery worldwide."
              },
              { 
                icon: "🔄", 
                title: "Easy Returns", 
                description: "30-day return policy. No questions asked, hassle-free process."
              },
              { 
                icon: "⭐", 
                title: "Quality Guaranteed", 
                description: "Premium materials and craftsmanship in every pair we sell."
              }
            ].map((benefit, index) => (
              <div key={index} className="text-center">
                <div className="text-5xl mb-4">{benefit.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-4">Stay in Style</h2>
          <p className="text-xl text-gray-300 mb-8">
            Subscribe to our newsletter for exclusive offers, new arrivals, and style tips.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="flex-1 px-6 py-4 rounded-full text-gray-900 focus:outline-none focus:ring-2 focus:ring-white"
            />
            <button className="bg-white text-gray-900 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 border-t border-gray-800 text-white py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <span className="text-2xl font-bold">StrideLuxe</span>
              <p className="mt-4 text-gray-400">Premium footwear for the modern professional.</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Shop</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Men's</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Women's</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Sports</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Sale</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Shipping</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Returns</a></li>
                <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">About</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Press</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacy</a></li>
              </ul>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-gray-800 text-center text-gray-400">
            <p>&copy; 2024 StrideLuxe. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
