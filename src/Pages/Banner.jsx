import React from 'react';
import "react-responsive-carousel/lib/styles/carousel.min.css";
import banner1 from '../assets/banner1.png'
import banner2 from '../assets/banner2.png'
import { Carousel } from "react-responsive-carousel";
const Banner = () => {
    return (
        <div className="max-w-7xl mx-auto mt-4 px-2">
            <Carousel
                autoPlay
                infiniteLoop
                showThumbs={false}
                showStatus={false}
                interval={4000}
                transitionTime={1000}
            >
                {/* Slide 1 */}
                <div>
                    <img
                        src={banner1 }
                        alt="Luxury Apartment 1"
                        className="rounded-xl h-[300px] md:h-[500px] object-cover w-full"
                    />
                   
                </div>

                {/* Slide 2 */}
                <div>
                    <img
                        src={banner2}
                        alt="Luxury Apartment 2"
                        className="rounded-xl h-[300px] md:h-[500px] object-cover w-full"
                    />
                    
                </div>
            </Carousel>
        </div>
    );
};

export default Banner;