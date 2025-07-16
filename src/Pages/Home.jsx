import React from 'react';
import Banner from './Banner';
import AboutBuilding from './Home/AboutBuilding';

import CouponCarousel from './Home/CouponCarousel ';
import LocationSection from './Home/LocationSection';


const Home = () => {
    return (
        <div>
            <Banner></Banner>
            <AboutBuilding></AboutBuilding>
            
            <CouponCarousel></CouponCarousel>
            <LocationSection></LocationSection>
           
        </div>
    );
};

export default Home;