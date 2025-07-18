import React from 'react';
// Changed imports to 'react-router-dom' for Link and NavLink
import { Link, NavLink } from 'react-router';
import useAuth from '../../Hooks/useAuth';

// Import any necessary icons
import { FaSignInAlt, FaSignOutAlt, FaHome, FaBuilding, FaThLarge, FaUserCircle } from 'react-icons/fa';

const Navbar = () => {
    const { user, logout } = useAuth();

    const handleLogout = () => {
        console.log('User trying to logout');
        logout().then(() => {
            // Optional: Show a success message
            // Swal.fire('Logged Out!', 'You have been successfully logged out.', 'success');
        }).catch((error) => {
            console.error("Logout Error:", error);
            // Swal.fire('Error!', error.message, 'error');
        });
    };

    // Helper function for NavLink active state styling
    const getNavLinkClass = ({ isActive }) =>
        `font-semibold text-lg hover:text-orange-500 transition-colors duration-200 
         ${isActive ? 'text-orange-600 border-b-2 border-orange-600 pb-1' : 'text-gray-700'}`;

    const navItems = (
        <>
            <li>
                <NavLink to="/" className={getNavLinkClass}>
                    <FaHome className="inline-block mr-1" /> Home
                </NavLink>
            </li>
            <li>
                <NavLink to="/apartmentList" className={getNavLinkClass}>
                    <FaBuilding className="inline-block mr-1" /> Apartments
                </NavLink>
            </li>
            <li>
                <NavLink to="/dashboard" className={getNavLinkClass}>
                    <FaThLarge className="inline-block mr-1" /> Dashboard
                </NavLink>
            </li>
        </>
    );

    return (
        // The main navbar div now directly applies full width, background, shadow, and sticky positioning.
        // Removed 'container mx-auto' from this div.
        <div className="navbar w-full bg-white shadow-lg sticky top-0 z-50 py-3 px-5 lg:px-10">
            {/* Navbar Start - Logo and Mobile Menu */}
            <div className="navbar-start">
                {/* Mobile Menu Dropdown */}
                <div className="dropdown">
                    <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden p-2">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" />
                        </svg>
                    </div>
                    <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[1] p-4 shadow-lg bg-white rounded-box w-52 space-y-2 border border-gray-100">
                        {navItems}
                        {user ? (
                            <>
                                <li className="px-4 py-2 text-sm text-gray-800 font-bold border-t pt-2 mt-2 border-gray-200">
                                    {user?.displayName || "User"}
                                </li>
                                <li>
                                    <button onClick={handleLogout} className="btn btn-sm btn-block btn-error text-white mt-2 flex items-center justify-center gap-2">
                                        <FaSignOutAlt /> Logout
                                    </button>
                                </li>
                            </>
                        ) : (
                            <li>
                                <Link to="/login" className="btn btn-sm btn-block btn-primary text-white mt-2 flex items-center justify-center gap-2">
                                    <FaSignInAlt /> Login
                                </Link>
                            </li>
                        )}
                    </ul>
                </div>
                {/* Logo */}
                <Link to="/" className="btn btn-ghost text-2xl font-extrabold text-gray-800 tracking-wider flex items-center gap-1">
                    <span className="text-orange-500">SKYLINE</span>
                    <span className="hidden sm:inline-block">RESIDENCY</span>
                </Link>
            </div>

            {/* Navbar Center - Desktop Menu */}
            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1 space-x-6">
                    {navItems}
                </ul>
            </div>

            {/* Navbar End - User/Login */}
            <div className="navbar-end">
                {user ? (
                    <div className="dropdown dropdown-end">
                        <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar border-2 border-transparent hover:border-orange-500 transition-all duration-200">
                            <div className="w-10 rounded-full overflow-hidden">
                                <img
                                    src={user?.photoURL || "https://i.ibb.co/L8rL1fX/profile.png"}
                                    alt="User Profile"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                        </div>
                        <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[2] p-4 shadow-lg bg-white rounded-box w-52 space-y-2 border border-gray-100">
                            <li className="px-4 py-2 text-base text-gray-800 font-bold border-b pb-2 mb-2 border-gray-200 text-center pointer-events-none">
                                {user?.displayName || "User"}
                            </li>
                            <li>
                                <button
                                    onClick={handleLogout}
                                    className="btn btn-sm btn-error text-white w-full flex items-center justify-center gap-2 mt-2"
                                >
                                    <FaSignOutAlt /> Logout
                                </button>
                            </li>
                        </ul>
                    </div>
                ) : (
                    <Link
                        to="/login"
                        className="btn bg-orange-500 hover:bg-orange-600 text-white font-semibold py-2 px-6 rounded-lg shadow-md transition-all duration-300 transform hover:scale-105 flex items-center gap-2"
                    >
                        <FaSignInAlt /> Login
                    </Link>
                )}
            </div>
        </div>
    );
};

export default Navbar;