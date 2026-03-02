
import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-950 text-gray-400 border-t border-gray-800 ">
      
      {/* Main Section */}
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-10">

        {/* Brand Info */}
        <div>
          <h2 className="text-xl font-bold text-white mb-4">
            WDMTech Labs
          </h2>
          <p className="text-sm leading-6">
            Your trusted destination for premium electronics including laptops,
            smartphones, cameras, and accessories at unbeatable prices.
          </p>
          <div className="mt-4 text-sm">
            📍 Ahmedabad, India <br />
            📞 +91 98765 43210 <br />
            📧 support@wdmtech.com
          </div>
        </div>

        {/* Categories */}
        <div>
          <h3 className="text-white font-semibold mb-4">Categories</h3>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-white cursor-pointer">Laptops</li>
            <li className="hover:text-white cursor-pointer">Smartphones</li>
            <li className="hover:text-white cursor-pointer">Cameras</li>
            <li className="hover:text-white cursor-pointer">Headphones</li>
            <li className="hover:text-white cursor-pointer">Accessories</li>
          </ul>
        </div>

        {/* Customer Support */}
        <div>
          <h3 className="text-white font-semibold mb-4">Customer Support</h3>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-white cursor-pointer">Track Order</li>
            <li className="hover:text-white cursor-pointer">Returns & Refunds</li>
            <li className="hover:text-white cursor-pointer">Warranty Policy</li>
            <li className="hover:text-white cursor-pointer">FAQs</li>
            <li className="hover:text-white cursor-pointer">Contact Us</li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="text-white font-semibold mb-4">Stay Updated</h3>
          <p className="text-sm mb-3">
            Subscribe to get latest gadget updates & exclusive offers.
          </p>
          <div className="flex">
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full px-3 py-2 rounded-l-md text-black focus:outline-none"
            />
            <button className="bg-orange-500 px-4 py-2 rounded-r-md text-white hover:bg-orange-600 transition">
              Subscribe
            </button>
          </div>

          <div className="mt-5 text-sm space-y-1">
            <p>🔒 Secure Payments</p>
            <p>🚚 Fast Delivery</p>
            <p>↩ 7-Day Easy Returns</p>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800 py-5 text-center text-sm">
        © {new Date().getFullYear()} WDMTech Labs. All Rights Reserved.
      </div>
    </footer>
  );
};
export default Footer