import React from 'react';
import aboutImage from '../../assets/about.jpg';

const AboutSection = () => {
  return (
    <section className="bg-gradient-to-br from-gray-50 to-white py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-10 lg:gap-16">
        
        {/* Left: Text Content */}
        <div className="flex-1 text-center md:text-left" data-aos="fade-right">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4 leading-tight">
            About <span className="text-orange-600">Skyline Residency</span>
          </h2>
          <div className="w-16 h-1 bg-orange-500 rounded-full mx-auto md:mx-0 mb-6"></div>

          <h4 className="text-xl sm:text-2xl font-medium text-gray-700 mb-4">
            Modern. Secure. Connected.
          </h4>
          
          <p className="text-gray-700 text-justify leading-relaxed text-base md:text-lg">
            Skyline Residency redefines urban living with modern design, smart features, and a prime location. 
            Enjoy rooftop gardens, 24/7 security, and easy access to schools, hospitals, and business hubs — 
            all crafted for a better lifestyle.
          </p>

          <button className="mt-8 px-6 py-2 bg-orange-600 text-white font-semibold rounded-full shadow-md hover:bg-orange-700 transition-all duration-300">
            Learn More
          </button>
        </div>

        {/* Right: Image */}
        <div className="flex-1 relative w-full max-w-md mx-auto md:max-w-none" data-aos="fade-left">
          <div className="absolute inset-0 bg-orange-200 rounded-3xl transform -rotate-2 translate-x-2 translate-y-2 opacity-75"></div>
          <img
            src={aboutImage}
            alt="Modern Apartment Building"
            className="relative z-10 rounded-3xl shadow-xl object-cover w-full h-[320px] md:h-[450px] lg:h-[500px] transition-transform duration-500 ease-in-out hover:scale-[1.02]"
          />
          <div className="absolute bottom-4 left-4 bg-white bg-opacity-80 backdrop-blur-sm px-4 py-2 rounded-md shadow text-sm text-gray-800 font-medium">
            “Live where your lifestyle matters.”
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
