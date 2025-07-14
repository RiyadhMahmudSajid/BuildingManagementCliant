import React from 'react';
import { FaFacebookF, FaLinkedinIn, FaTwitter, FaEnvelope } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-orange-50 text-gray-800 border-t border-orange-200 py-10">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-10">
        
        {/* Brand Section */}
        <div>
          <h2 className="text-2xl font-bold text-orange-600">Skyline Residency</h2>
          <p className="text-sm mt-3">
            Elevating modern living with secure, luxurious apartments at the heart of Dhaka.
            We ensure peaceful, connected, and elegant urban living.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="/" className="hover:underline">Home</a></li>
            <li><a href="/apartment" className="hover:underline">Apartments</a></li>
            <li><a href="/#location" className="hover:underline">Location</a></li>
            <li><a href="/login" className="hover:underline">Login</a></li>
          </ul>
        </div>

        {/* Contact & Socials */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Contact & Follow</h3>
          <p className="text-sm mb-2">House #12, Block-B, Bashundhara R/A, Dhaka</p>
          <p className="text-sm mb-4">Email: support@skylinebd.com</p>

          <div className="flex gap-4 text-orange-600 text-xl">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer"><FaFacebookF /></a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer"><FaLinkedinIn /></a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer"><FaTwitter /></a>
            <a href="mailto:support@skylinebd.com"><FaEnvelope /></a>
          </div>
        </div>
      </div>

      <div className="mt-10 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} Skyline Residency. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
