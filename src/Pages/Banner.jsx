import React from 'react';
import "react-responsive-carousel/lib/styles/carousel.min.css";
import ban1 from '../assets/ban2.jpg'; // Path to your first banner image
import banner2 from '../assets/Ban3.jpg'; // Path to your second banner image
import { Carousel } from "react-responsive-carousel";

const Banner = () => {
    // Define the content for each slide
    const slides = [
        {
            image: ban1,
            alt: "Modern City Living",
            heading: "Elevate Your Lifestyle.",
            subheading: "Discover Modern Living in the Heart of Dhaka.",
            buttonText: "Explore Apartments",
            buttonLink: "/apartments" // Example link
        },
        {
            image: banner2,
            alt: "Building Management Solutions",
            heading: "Seamless Building Management.",
            subheading: "Expert Solutions for a Better Community Life.",
            buttonText: "Learn More",
            buttonLink: "/services" // Example link
        }
        // You can add more slides here
    ];

    return (
        <div className="max-w-7xl mx-auto mt-4 px-2">
            <Carousel
                autoPlay
                infiniteLoop
                showThumbs={false}
                showStatus={false}
                interval={4000}
                transitionTime={1000}
                className="rounded-xl overflow-hidden" // Apply rounded corners to the carousel itself
            >
                {/* Loop through the slides array to render each one */}
                {slides.map((slide, index) => (
                    <div
                        key={index} // Use a unique key for each slide
                        className="relative w-full h-[300px] md:h-[500px] flex flex-col items-center justify-center text-white text-center p-4"
                        style={{
                            // Apply a linear gradient overlay for better text readability
                            // and then the background image
                            backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(${slide.image})`,
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                            backgroundRepeat: 'no-repeat',
                        }}
                    >
                        {/* Main Heading */}
                        <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold mb-3 leading-tight drop-shadow-lg">
                            {slide.heading}
                        </h1>

                        {/* Sub-heading */}
                        <p className="text-lg md:text-xl lg:text-2xl font-semibold max-w-2xl drop-shadow-md">
                            {slide.subheading}
                        </p>

                        {/* Optional: Call to Action Button */}
                        {slide.buttonText && (
                            <button
                                className="mt-8 px-6 py-3 bg-orange-600 hover:bg-orange-700 text-white font-bold rounded-lg shadow-lg transition duration-300 transform hover:scale-105"
                                onClick={() => slide.buttonLink && alert(`Navigating to ${slide.buttonLink}`)} // Replace with actual navigation
                            >
                                {slide.buttonText}
                            </button>
                        )}
                    </div>
                ))}
            </Carousel>
        </div>
    );
};

export default Banner;