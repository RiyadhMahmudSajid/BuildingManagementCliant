import React from 'react';
import { Link, NavLink } from 'react-router';
import useAuth from '../../Hooks/useAuth';

const Navbar = () => {
  const { user, logout  } = useAuth()
  const handleLogout = () => {
    console.log('user trying to logout')
    logout().then(() => {

    }).catch((error) => {
      alert(error.message)
    })
  }

  const navItems = <>
    <li><NavLink to="/" className="font-semibold">Home</NavLink></li>
    <li><NavLink to="/apartmentList" className="font-semibold">Apartment</NavLink></li>
    <li><NavLink to="/dashboard" className="font-semibold">Dashboard</NavLink></li>
  </>
  return (
    <div className="navbar bg-base-100 shadow-md sticky top-0 z-50">
      {/* Navbar Start */}
      <div className="navbar-start">
        {/* Mobile Menu */}
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none"
              viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16" />
            </svg>
          </div>
          <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52">
            {navItems}
          </ul>
        </div>
        <Link to="/" className="btn btn-ghost text-xl font-bold text-orange-500">🏢 BMS</Link>
      </div>

      {/* Navbar Center */}
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">
          {navItems}
        </ul>
      </div>

      {/* Navbar End */}
      <div className="navbar-end">
        {/* If user is logged in, show profile pic with dropdown */}
        {
          user ? (
            <div className="dropdown dropdown-end">
              <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
                <div className="w-10 rounded-full">
                  <img src={user?.photoURL || "https://i.ibb.co/L8rL1fX/profile.png"} alt="profile" />
                </div>
              </div>
              <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[2] p-3 shadow bg-base-100 rounded-box w-52">
                <li className="text-center font-bold text-sm pointer-events-none">{user?.displayName || "User"}</li>
                {/* <li><Link to="/dashboard">Dashboard</Link></li> */}
                <li><button onClick={handleLogout}>Logout</button></li>
              </ul>
            </div>
          ) : (
            <Link to="/login" className="btn btn-outline btn-sm">Login</Link>
          )
        }
      </div>
    </div>
  );
};

export default Navbar;