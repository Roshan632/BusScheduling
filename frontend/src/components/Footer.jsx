import React from "react";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedin } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-200 mt-10">
      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* Company Info */}
        <div>
          <h2 className="text-2xl font-bold mb-4">BusScheduler</h2>
          <p className="text-gray-400">
            Reliable bus schedules at your fingertips. Connect with drivers, plan trips, and travel stress-free.
          </p>
          <div className="flex mt-4 space-x-4">
            <a href="#"><FaFacebookF className="hover:text-white transition"/></a>
            <a href="#"><FaTwitter className="hover:text-white transition"/></a>
            <a href="#"><FaInstagram className="hover:text-white transition"/></a>
            <a href="#"><FaLinkedin className="hover:text-white transition"/></a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2 text-gray-400">
            <li><a href="/" className="hover:text-white">Home</a></li>
            <li><a href="/search" className="hover:text-white">Services</a></li>
            <li><a href="/" className="hover:text-white">Contact</a></li>
            <li><a href="/services" className="hover:text-white">About Us</a></li>
          </ul>
        </div>

        {/* Customer Service */}
        <div>
          <h3 className="font-semibold mb-4">Customer Service</h3>
          <ul className="space-y-2 text-gray-400">
            <li><a href="/faq" className="hover:text-white">FAQ</a></li>
            <li><a href="/support" className="hover:text-white">Support</a></li>
            <li><a href="/terms" className="hover:text-white">Terms & Conditions</a></li>
            <li><a href="/privacy" className="hover:text-white">Privacy Policy</a></li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="font-semibold mb-4">Subscribe</h3>
          <p className="text-gray-400 mb-4">Get updates and latest bus schedules in your inbox.</p>
          <form className="flex flex-col space-y-2">
            <input
              type="email"
              placeholder="Your email"
              className="px-3 py-2 rounded bg-gray-800 border border-gray-700 text-gray-200 focus:outline-none"
            />
            <button className="bg-blue-600 hover:bg-blue-500 text-white px-3 py-2 rounded transition">
              Subscribe
            </button>
          </form>
        </div>

      </div>

      <div className="border-t border-gray-800 mt-8 pt-4 text-center text-gray-500 text-sm">
        &copy; {new Date().getFullYear()} BusScheduler. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
