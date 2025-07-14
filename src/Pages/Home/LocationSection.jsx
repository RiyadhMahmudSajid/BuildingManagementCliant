import React from 'react';
 // নিশ্চিত করুন যে এই পাথটি সঠিক

// React Icons থেকে প্রয়োজনীয় আইকন ইম্পোর্ট করুন
import { FaMapMarkerAlt, FaRoad, FaGraduationCap, FaHospitalSymbol, FaShoppingBag } from 'react-icons/fa'; // FaHospitalSymbol ব্যবহার করছি
import { LeafletMap } from './LeafletMap ';

const LocationSection = () => {
    return (
        <section className="bg-gradient-to-br from-gray-50 to-white py-16 md:py-24 px-4 sm:px-6 lg:px-8 overflow-hidden" id="location">
            <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12 lg:gap-20">

                {/* Map Section - এটি অপরিবর্তিত থাকবে */}
                <div className="flex-1 w-full lg:min-h-[500px] flex items-center justify-center" data-aos="fade-right">
                    <div className="shadow-2xl rounded-3xl overflow-hidden w-full h-[400px] md:h-[500px]">
                        <LeafletMap />
                    </div>
                </div>

                {/* Text Info Section - এই অংশটিই নতুনভাবে ডিজাইন করা হয়েছে */}
                <div className="flex-1 text-center lg:text-left space-y-6" data-aos="fade-left">
                    <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4 leading-tight">
                        Our Prime <span className="text-orange-600">Location</span>
                    </h2>
                    <div className="w-20 h-1 bg-orange-500 rounded-full mx-auto lg:mx-0 mb-6"></div>

                    <p className="text-gray-700 text-lg leading-relaxed mb-6 text-justify">
                        <span className="font-bold text-orange-700">Skyline Residency</span> is strategically located at <span className="font-semibold text-gray-900">House #12, Block-B, Bashundhara R/A, Dhaka</span> — one of the most prestigious and secure residential zones in the city. Designed for utmost convenience, our apartments offer unparalleled accessibility for your daily commute, educational pursuits, and leisure activities.
                    </p>

                    {/* নতুন ডিজাইনের জন্য "Easy Access & Proximity" অংশ */}
                    <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center justify-center lg:justify-start">
                        <FaRoad className="text-3xl text-orange-500 mr-3" />
                        Easy Access & Proximity
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                        {/* 10 minutes from Kuril Flyover */}
                        <div className="flex items-start text-left">
                            <div className="flex-shrink-0 bg-orange-100 p-3 rounded-full mr-4">
                                <FaRoad className="text-xl text-orange-600" />
                            </div>
                            <div>
                                <p className="font-semibold text-gray-800 text-lg">10 minutes</p>
                                <p className="text-gray-600 text-base">from <span className="font-bold">Kuril Flyover</span> – ensuring smooth city connections.</p>
                            </div>
                        </div>

                        {/* 5 minutes from NSU & IUB */}
                        <div className="flex items-start text-left">
                            <div className="flex-shrink-0 bg-orange-100 p-3 rounded-full mr-4">
                                <FaGraduationCap className="text-xl text-orange-600" />
                            </div>
                            <div>
                                <p className="font-semibold text-gray-800 text-lg">5 minutes</p>
                                <p className="text-gray-600 text-base">from leading institutions like <span className="font-bold">NSU & IUB Universities</span>.</p>
                            </div>
                        </div>

                        {/* 7 minutes from Evercare Hospital */}
                        <div className="flex items-start text-left">
                            <div className="flex-shrink-0 bg-orange-100 p-3 rounded-full mr-4">
                                <FaHospitalSymbol className="text-xl text-orange-600" />
                            </div>
                            <div>
                                <p className="font-semibold text-gray-800 text-lg">7 minutes</p>
                                <p className="text-gray-600 text-base">from <span className="font-bold">Evercare Hospital</span> – for immediate medical care.</p>
                            </div>
                        </div>

                        {/* 3 minutes from Jamuna Future Park */}
                        <div className="flex items-start text-left">
                            <div className="flex-shrink-0 bg-orange-100 p-3 rounded-full mr-4">
                                <FaShoppingBag className="text-xl text-orange-600" />
                            </div>
                            <div>
                                <p className="font-semibold text-gray-800 text-lg">3 minutes</p>
                                <p className="text-gray-600 text-base">from <span className="font-bold">Jamuna Future Park</span> – your ultimate shopping and entertainment hub.</p>
                            </div>
                        </div>
                    </div> {/* End of grid */}

                    <button className="mt-10 px-8 py-3 bg-orange-600 text-white font-semibold rounded-full shadow-lg hover:bg-orange-700 transition-all duration-300 transform hover:scale-105">
                        Get Detailed Directions
                    </button>
                </div>
            </div>
        </section>
    );
};

export default LocationSection;