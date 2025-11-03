import Image from "next/image";
import { Cpu, Sun, Moon } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#0b0f19] text-gray-300 pt-10 pb-6">
      <div className="container mx-auto px-4">
        {/* Top Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Left Side */}
          <div>
            <div className="flex items-center mb-4">
              <div className="flex items-center space-x-2">
                <Cpu className="w-6 h-6 text-cyan-400" />
                <span className="text-white text-2xl font-semibold">SaaSBrand</span>
              </div>
              <div className="h-6 border-l border-gray-500 mx-3"></div>
              <span className="text-white font-medium">Banking made easy.</span>
            </div>

            <p className="text-gray-400 mb-4 max-w-md">
              With just a few taps, you can securely manage your finances from the palm
              of your hand. Download our app today and take control of your finances
              like never before!
            </p>

            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              {/* Country Select */}
              <div className="relative">
                <select className="bg-gray-800 text-gray-300 text-sm px-3 py-2 pr-8 rounded-md appearance-none">
                  <option disabled>Choose country</option>
                  <option>Australia</option>
                  <option>Belgium</option>
                  <option>Canada</option>
                  <option>Denmark</option>
                  <option>United States</option>
                </select>
                <svg
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400"
                  width="16"
                  height="16"
                  fill="currentColor"
                  viewBox="0 0 16 16"
                >
                  <path d="M3 6l5 5 5-5H3z" />
                </svg>
              </div>

              {/* Social Links */}
<div className="flex gap-3">
  {[
    { href: "https://facebook.com", Icon: "Facebook" },
    { href: "https://instagram.com", Icon: "Instagram" },
    { href: "https://youtube.com", Icon: "Youtube" },
    { href: "https://x.com", Icon: "Twitter" },
    { href: "https://linkedin.com", Icon: "Linkedin" },
  ].map(({ href, Icon }, i) => {
    const IconComponent = require("lucide-react")[Icon];
    return (
      <a
        key={i}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="w-10 h-10 flex items-center justify-center bg-gray-800 hover:bg-gray-700 rounded-full transition"
      >
        <IconComponent className="w-5 h-5 text-gray-300 hover:text-white transition" />
      </a>
    );
  })}
</div>

            </div>
          </div>

          {/* Right Side */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {/* Tools & Features */}
            <div>
              <h6 className="text-white font-semibold mb-3">Tools and features</h6>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white">Bill payment tracker</a></li>
                <li><a href="#" className="hover:text-white">Budgeting goal tracker</a></li>
                <li><a href="#" className="hover:text-white">Budget alerts</a></li>
                <li><a href="#" className="hover:text-white">Categorize transactions</a></li>
                <li><a href="#" className="hover:text-white">Investment tracker</a></li>
                <li><a href="#" className="hover:text-white">Loan calculator</a></li>
                <li><a href="#" className="hover:text-white">Investment calculator</a></li>
              </ul>
            </div>

            {/* Resources */}
            <div>
              <h6 className="text-white font-semibold mb-3">Resources</h6>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white">About Silicon</a></li>
                <li><a href="#" className="hover:text-white">Latest news and insights</a></li>
                <li><a href="#" className="hover:text-white">Budgeting tips</a></li>
                <li><a href="#" className="hover:text-white">Investing tips</a></li>
                <li><a href="#" className="hover:text-white">Financial planning tips</a></li>
                <li><a href="#" className="hover:text-white">Careers at Silicon</a></li>
              </ul>
            </div>

            {/* Help Center */}
            <div>
              <h6 className="text-white font-semibold mb-3">Help center</h6>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white">Help center</a></li>
                <li><a href="#" className="hover:text-white">Community</a></li>
                <li><a href="#" className="hover:text-white">Support chat</a></li>
                <li><a href="#" className="hover:text-white">API documentation</a></li>
                <li><a href="#" className="hover:text-white">Account & transactions</a></li>
                <li><a href="#" className="hover:text-white">Login and password</a></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 mt-10 pt-6 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <div className="flex gap-4 mb-3 md:mb-0">
            <a href="#" className="hover:text-white">Terms and conditions</a>
            <a href="#" className="hover:text-white">Privacy policy</a>
            <a href="#" className="hover:text-white">Contact</a>
          </div>
          <p>
            © {new Date().getFullYear()} All rights reserved. Made by{" "}
            <a
              href="https://coderthemes.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-300 hover:text-white"
            >
              Coderthemes
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
