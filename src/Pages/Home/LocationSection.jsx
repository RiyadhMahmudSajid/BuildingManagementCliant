import React from 'react';

import { LeafletMap } from './LeafletMap ';

const LocationSection = () => {
    return (
        <section className="bg-white py-20 px-4" id="location">
            <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12">
                {/* Image */}
                <div className="flex-1">
                    <LeafletMap />
                </div>

                {/* Text Info */}
                <div className="flex-1" data-aos="fade-left">
                    <h2 className="text-4xl font-bold text-orange-700 mb-4">
                        📍 Our Location
                    </h2>
                    <p className="text-gray-700 text-lg mb-4 leading-relaxed text-justify">
                        Skyline Residency is conveniently located at **House #12, Block-B, Bashundhara R/A, Dhaka** —
                        one of the most prestigious and secure residential zones in the city. Whether you're commuting for work, education,
                        or leisure, our apartment is easily accessible via major roads and public transport.
                    </p>
                    <ul className="text-gray-600 list-disc list-inside text-base leading-relaxed">
                        <li>🚗 10 min from Kuril Flyover</li>
                        <li>🏫 5 min from NSU & IUB universities</li>
                        <li>🏥 7 min from Evercare Hospital</li>
                        <li>🛍️ 3 min from Jamuna Future Park</li>
                    </ul>
                </div>
            </div>
        </section>
    );
};

export default LocationSection;
