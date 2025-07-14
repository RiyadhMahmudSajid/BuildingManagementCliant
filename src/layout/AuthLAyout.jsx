import React from 'react';
import Navbar from '../Pages/shared/Navbar';
import { Outlet } from 'react-router';
import Footer from '../Pages/Footer';

const AuthLAyout = () => {
    return (
        <div>
            <Navbar></Navbar>
            <Outlet></Outlet>
            <Footer></Footer>
        </div>
    );
};

export default AuthLAyout;