import React from "react";

const Footer = () => {
  return (
    <footer id="contact" className="bg-[#F5F5F5] text-gray-700">
      <div className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Logo & Description */}
          <div>
            <h2 className="text-3xl font-bold">Panto</h2>
            <p className="mt-4 text-sm leading-7">
              Building modern furniture experiences with elegant design and
              premium quality for every home.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-lg font-semibold">Quick Links</h3>

            <ul className="space-y-3">
              <li><a href="/" className="hover:text-black transition">Home</a></li>
              <li><a href="/about" className="hover:text-black transition">About</a></li>
              <li><a href="/services" className="hover:text-black transition">Services</a></li>
              <li><a href="/contact" className="hover:text-black transition">Contact</a></li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="mb-4 text-lg font-semibold">Follow Us</h3>

            <div className="flex flex-col gap-3">
              <a href="#" className="hover:text-black transition">Facebook</a>
              <a href="#" className="hover:text-black transition">Twitter</a>
              <a href="#" className="hover:text-black transition">Instagram</a>
              <a href="#" className="hover:text-black transition">LinkedIn</a>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-orange-300 pt-6 text-center text-sm">
          © {new Date().getFullYear()} Panto. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;