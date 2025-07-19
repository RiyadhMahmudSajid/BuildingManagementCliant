import React from 'react';
import { FaFacebookF, FaLinkedinIn, FaTwitter, FaEnvelope } from 'react-icons/fa';
import { Link } from 'react-router';

const Footer = () => {
    return (
        <footer className="bg-gradient-to-br from-orange-50 to-orange-100 text-gray-800 border-t border-orange-200 py-16 md:py-20"> {/* <--- এখানে পরিবর্তন: হালকা গ্রেডিয়েন্ট ব্যাকগ্রাউন্ড */}
            <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12 lg:gap-16">

                {/* Brand Section */}
                <div className="flex flex-col items-start">
                    <h2 className="text-4xl font-extrabold text-orange-700 mb-4 tracking-tight">Skyline Residency</h2> {/* <--- বড় এবং বোল্ড ব্র্যান্ড নাম */}
                    <p className="text-base text-gray-700 leading-relaxed">
                        Elevating modern living with secure, luxurious apartments at the heart of Dhaka.
                        We ensure peaceful, connected, and elegant urban living experiences.
                    </p>
                    <p className="text-sm text-gray-500 mt-4">
                        Your dream home, redefined.
                    </p>
                </div>

                {/* Quick Links */}
                <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-6 relative pb-2"> {/* <--- হেডিং স্টাইল */}
                        Quick Links
                        <span className="absolute bottom-0 left-0 w-12 h-0.5 bg-orange-500"></span> {/* <--- ছোট কমলা আন্ডারলাইন */}
                    </h3>
                    <ul className="space-y-3 text-base">
                        <li><Link to="/" className="text-gray-700 hover:text-orange-600 transition-colors duration-300 transform hover:translate-x-1 inline-block">Home</Link></li>
                        <li><Link to="/apartment" className="text-gray-700 hover:text-orange-600 transition-colors duration-300 transform hover:translate-x-1 inline-block">Apartments</Link></li>
                        <li><a href="/#location" className="text-gray-700 hover:text-orange-600 transition-colors duration-300 transform hover:translate-x-1 inline-block">Location</a></li>
                        <li><Link to="/login" className="text-gray-700 hover:text-orange-600 transition-colors duration-300 transform hover:translate-x-1 inline-block">Login</Link></li>
                        <li><Link to="/dashboard" className="text-gray-700 hover:text-orange-600 transition-colors duration-300 transform hover:translate-x-1 inline-block">Dashboard</Link></li>
                    </ul>
                </div>

                {/* Contact & Socials */}
                <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-6 relative pb-2"> {/* <--- হেডিং স্টাইল */}
                        Contact & Follow
                        <span className="absolute bottom-0 left-0 w-12 h-0.5 bg-orange-500"></span> {/* <--- ছোট কমলা আন্ডারলাইন */}
                    </h3>
                    <p className="text-base text-gray-700 mb-3">
                        <span className="font-semibold text-gray-800">Address:</span> House #12, Block-B, Bashundhara R/A, Dhaka.
                    </p>
                    <p className="text-base text-gray-700 mb-6">
                        <span className="font-semibold text-gray-800">Email:</span> <a href="mailto:support@skylinebd.com" className="hover:underline text-orange-600">support@skylinebd.com</a>
                    </p>

                    <div className="flex gap-4 text-white text-xl"> {/* <--- আইকনগুলোর রঙ ও আকারের জন্য */}
                        <a
                            href="https://facebook.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-11 h-11 flex items-center justify-center rounded-full bg-orange-600 hover:bg-orange-700 transition-all duration-300 shadow-md transform hover:scale-110"
                            aria-label="Facebook"
                        >
                            <FaFacebookF />
                        </a>
                        <a
                            href="https://linkedin.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-11 h-11 flex items-center justify-center rounded-full bg-orange-600 hover:bg-orange-700 transition-all duration-300 shadow-md transform hover:scale-110"
                            aria-label="LinkedIn"
                        >
                            <FaLinkedinIn />
                        </a>
                        <a
                            href="https://twitter.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-11 h-11 flex items-center justify-center rounded-full bg-orange-600 hover:bg-orange-700 transition-all duration-300 shadow-md transform hover:scale-110"
                            aria-label="Twitter"
                        >
                            <FaTwitter />
                        </a>
                        <a
                            href="mailto:support@skylinebd.com"
                            className="w-11 h-11 flex items-center justify-center rounded-full bg-orange-600 hover:bg-orange-700 transition-all duration-300 shadow-md transform hover:scale-110"
                            aria-label="Email"
                        >
                            <FaEnvelope />
                        </a>
                    </div>
                </div>
            </div>

            {/* Copyright Section */}
            <div className="border-t border-orange-200 mt-16 pt-8 text-center text-base text-gray-600 px-4"> {/* <--- বর্ডার, প্যাডিং ও টেক্সট কালার */}
                © {new Date().getFullYear()} Skyline Residency. All rights reserved.
                <p className="mt-2 text-sm">Crafted with care by Skyline Team.</p> {/* <--- ছোট যোগ করা টেক্সট */}
            </div>
        </footer>
    );
};

export default Footer;