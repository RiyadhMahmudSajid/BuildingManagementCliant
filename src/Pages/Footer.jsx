import React from 'react';
import { FaFacebookF, FaLinkedinIn, FaTwitter, FaEnvelope } from 'react-icons/fa'; // Icons are back as per your original code
import { Link } from 'react-router'; // Using react-router-dom for Link

const Footer = () => {
    return (
        <footer className="bg-gray-50 text-gray-800 py-16 md:py-20 font-sans">
            <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12 lg:gap-16">

                {/* Left Section - Orange Box with Brand Info (Styled like the demo's red box) */}
                <div className="bg-orange-600 text-white p-8 md:p-10 rounded-2xl shadow-xl flex flex-col justify-between">
                    <div>
                        <h2 className="text-3xl font-extrabold mb-2 tracking-tight">Skyline Residency</h2> {/* Your Brand Name */}
                        <p className="text-sm font-medium opacity-80 mb-6">Elevating Modern Living</p> {/* Tagline */}

                        {/* Example of adding business hours if needed, adapted to your context */}
                        <p className="text-base mb-2 font-medium">Office Hours: <span className="font-bold">Sunday - Thursday, 9 AM - 6 PM</span></p>
                        <p className="text-base mb-6 font-medium">Closed on Friday & Saturday</p>
                    </div>
                    
                    {/* You can add a rating or a slogan here, similar to the demo's Tripadvisor rating */}
                    <p className="text-sm mt-auto">
                        Your dream home, redefined.
                    </p>
                </div>

                {/* Quick Links Section (Styled like the demo's About/Menu) */}
                <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-6 relative pb-2">
                        Quick Links
                        <span className="absolute bottom-0 left-0 w-8 h-0.5 bg-yellow-400"></span> {/* Demo's yellow underline */}
                    </h3>
                    <ul className="space-y-3 text-base">
                        <li>
                            <Link to="/" className="text-gray-700 hover:text-orange-600 transition-colors duration-200 flex items-center">
                                <span className="mr-2 text-orange-600 text-sm">&gt;</span> Home
                            </Link>
                        </li>
                        <li>
                            <Link to="/apartment" className="text-gray-700 hover:text-orange-600 transition-colors duration-200 flex items-center">
                                <span className="mr-2 text-orange-600 text-sm">&gt;</span> Apartments
                            </Link>
                        </li>
                        <li>
                            <a href="/#location" className="text-gray-700 hover:text-orange-600 transition-colors duration-200 flex items-center">
                                <span className="mr-2 text-orange-600 text-sm">&gt;</span> Location
                            </a>
                        </li>
                        <li>
                            <Link to="/login" className="text-gray-700 hover:text-orange-600 transition-colors duration-200 flex items-center">
                                <span className="mr-2 text-orange-600 text-sm">&gt;</span> Login
                            </Link>
                        </li>
                        <li>
                            <Link to="/dashboard" className="text-gray-700 hover:text-orange-600 transition-colors duration-200 flex items-center">
                                <span className="mr-2 text-orange-600 text-sm">&gt;</span> Dashboard
                            </Link>
                        </li>
                    </ul>
                </div>

                {/* Contact & Socials (Styled like a demo column, but with your icons/info) */}
                <div className="md:col-span-1">
                    <h3 className="text-xl font-bold text-gray-800 mb-6 relative pb-2">
                        Contact & Follow
                        <span className="absolute bottom-0 left-0 w-8 h-0.5 bg-yellow-400"></span> {/* Demo's yellow underline */}
                    </h3>
                    <p className="text-base text-gray-700 mb-3">
                        <span className="font-semibold text-gray-800">Address:</span> House #12, Block-B, Bashundhara R/A, Dhaka.
                    </p>
                    <p className="text-base text-gray-700 mb-6">
                        <span className="font-semibold text-gray-800">Email:</span> <a href="mailto:support@skylinebd.com" className="hover:underline text-orange-600">support@skylinebd.com</a>
                    </p>

                    {/* Social Icons (kept your original icons but styled for the footer) */}
                    <div className="flex gap-4 text-white text-xl">
                        <a
                            href="https://facebook.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-10 h-10 flex items-center justify-center rounded-full bg-orange-600 hover:bg-orange-700 transition-all duration-300 shadow-md transform hover:scale-110"
                            aria-label="Facebook"
                        >
                            <FaFacebookF />
                        </a>
                        <a
                            href="https://linkedin.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-10 h-10 flex items-center justify-center rounded-full bg-orange-600 hover:bg-orange-700 transition-all duration-300 shadow-md transform hover:scale-110"
                            aria-label="LinkedIn"
                        >
                            <FaLinkedinIn />
                        </a>
                        <a
                            href="https://twitter.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-10 h-10 flex items-center justify-center rounded-full bg-orange-600 hover:bg-orange-700 transition-all duration-300 shadow-md transform hover:scale-110"
                            aria-label="Twitter"
                        >
                            <FaTwitter />
                        </a>
                        <a
                            href="mailto:support@skylinebd.com"
                            className="w-10 h-10 flex items-center justify-center rounded-full bg-orange-600 hover:bg-orange-700 transition-all duration-300 shadow-md transform hover:scale-110"
                            aria-label="Email"
                        >
                            <FaEnvelope />
                        </a>
                    </div>
                </div>

                {/* Newsletter Section (As per demo, but using your theme color) */}
                <div className="md:col-span-1">
                    <h3 className="text-xl font-bold text-gray-800 mb-6 relative pb-2">
                        Newsletter
                        <span className="absolute bottom-0 left-0 w-8 h-0.5 bg-yellow-400"></span> {/* Demo's yellow underline */}
                    </h3>
                    <p className="text-gray-600 mb-4">Get recent news and updates from Skyline Residency.</p>
                    <div className="flex flex-col sm:flex-row gap-3">
                        <input
                            type="email"
                            placeholder="Your Email Address"
                            className="flex-grow p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-300"
                        />
                        <button className="bg-orange-600 text-white font-semibold py-3 px-6 rounded-lg hover:bg-orange-700 transition-colors duration-300 shadow-md">
                            Subscribe
                        </button>
                    </div>
                </div>
            </div>

            {/* Copyright Section (Styled like demo's bottom line) */}
            <div className="w-full h-2 bg-orange-400 mt-16"></div> {/* Bottom yellow line */}
            <div className="max-w-7xl mx-auto px-6 lg:px-8 mt-4 text-center text-sm text-gray-600">
                <p>&copy; {new Date().getFullYear()} Skyline Residency. All rights reserved.</p>
                <p className="mt-2 text-sm">Crafted with care by Skyline Team.</p>
            </div>
        </footer>
    );
};

export default Footer;