import React from 'react';
// Ensure NavLink is from 'react-router-dom'
import useUserRole from '../Hooks/useUserRole'; // Adjust path if necessary

// Import icons for navigation links
import {
    FaUser, FaBullhorn, FaCreditCard, FaHistory, FaUsers, FaUserCog,
    FaRegNewspaper, FaHandshake, FaChartBar, FaUserShield, FaInbox, FaHome
} from 'react-icons/fa';
import { Link, NavLink, Outlet } from 'react-router';

const DashboardLayout = () => {
    const { role, roleLoading } = useUserRole();

    if (roleLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-white">
                <p className="text-center text-xl font-semibold text-gray-700">Loading Dashboard...</p>
            </div>
        );
    }

    // Helper function for active link styling
    const getNavLinkClass = ({ isActive }) =>
        `flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 text-white
         ${isActive ? 'bg-orange-600 text-white shadow-md' : 'text-gray-700 hover:bg-gray-200 hover:text-orange-600'}`;

    return (
        <div className="drawer lg:drawer-open">
            <input id="my-drawer-2" type="checkbox" className="drawer-toggle" />

            {/* Main Content Area */}
            <div className="drawer-content flex flex-col items-start lg:items-stretch bg-gradient-to-br from-gray-100 to-white p-4 lg:p-8 min-h-screen">
                {/* Drawer toggle for small screens */}
                <label htmlFor="my-drawer-2" className="btn btn-primary drawer-button lg:hidden mb-6 bg-orange-500 hover:bg-orange-600 text-white border-none shadow-md">
                    <FaHome className="mr-2" /> Open Dashboard Menu
                </label>

                {/* Render nested routes here with some padding and nice background */}
                <div className="flex-grow w-full bg-white rounded-xl shadow-lg p-6 lg:p-8">
                    <Outlet />
                </div>
            </div>

            {/* Sidebar / Drawer */}
            <div className="drawer-side z-40"> {/* Higher z-index to appear on top */}
                <label htmlFor="my-drawer-2" aria-label="close sidebar" className="drawer-overlay"></label>
                <ul className="menu p-4 w-80 min-h-full bg-gray-800 text-gray-200 shadow-xl space-y-2 lg:space-y-3">
                    {/* Sidebar Header/Logo - Optional */}
                    <Link to="/">

                        <li className="mb-6 flex items-center justify-center py-4 bg-gray-900 rounded-lg">
                            <span className="text-2xl font-extrabold text-orange-500 tracking-wider">SKYLINE</span>
                            <span className="text-2xl font-extrabold text-white">RESIDENCY</span>
                        </li>

                    </Link>
                    {/* User Dashboard Links */}
                    {role === 'user' && (
                        <>
                            <li>
                                <NavLink to="/dashboard/my-profile" className={getNavLinkClass} >
                                    <FaUser className="text-lg text-white" /> My Profile
                                </NavLink>
                            </li>
                            <li>
                                <NavLink to="/dashboard/announcements" className={getNavLinkClass}>
                                    <FaBullhorn className="text-lg text-white" /> Announcements
                                </NavLink>
                            </li>
                        </>
                    )}

                    {/* Member Dashboard Links */}
                    {role === 'member' && (
                        <>
                            <li>
                                <NavLink to="/dashboard/member-profile" className={getNavLinkClass}>
                                    <FaUser className="text-lg text-white" /> My Profile
                                </NavLink>
                            </li>
                            <li>
                                <NavLink to="/dashboard/make-payment" className={getNavLinkClass}>
                                    <FaCreditCard className="text-lg text-white" /> Make Payment
                                </NavLink>
                            </li>
                            <li>
                                <NavLink to="/dashboard/payment-history" className={getNavLinkClass}>
                                    <FaHistory className="text-lg text-white" /> Payment History
                                </NavLink>
                            </li>
                            <li>
                                <NavLink to="/dashboard/announcements" className={getNavLinkClass}>
                                    <FaBullhorn className="text-lg text-white" /> Announcements
                                </NavLink>
                            </li>
                        </>
                    )}

                    {/* Admin Dashboard Links */}
                    {role === 'admin' && (
                        <>
                            <li>
                                <NavLink to="/dashboard/admin-profile" className={getNavLinkClass}>
                                    <FaUserShield className="text-lg text-white" /> Admin Profile
                                </NavLink>
                            </li>
                            <li>
                                <NavLink to="/dashboard/manage-members" className={getNavLinkClass}>
                                    <FaUserCog className="text-lg text-white" /> Manage Members
                                </NavLink>
                            </li>
                            <li>
                                <NavLink to="/dashboard/manage-users" className={getNavLinkClass}>
                                    <FaUsers className="text-lg text-white" /> Manage Users
                                </NavLink>
                            </li>
                            <li>
                                <NavLink to="/dashboard/post-announcement" className={getNavLinkClass}>
                                    <FaRegNewspaper className="text-lg text-white" /> Post Announcement
                                </NavLink>
                            </li>
                            <li>
                                <NavLink to="/dashboard/manage-agreements" className={getNavLinkClass}>
                                    <FaHandshake className="text-lg text-white" /> Manage Agreements
                                </NavLink>
                            </li>
                            <li>
                                <NavLink to="/dashboard/agreement-requests" className={getNavLinkClass}> {/* Updated path */}
                                    <FaInbox className="text-lg text-white" /> Agreement Requests
                                </NavLink>
                            </li>
                            <li>
                                <NavLink to="/dashboard/manage-Coupons" className={getNavLinkClass}> {/* Updated path */}
                                    <FaInbox className="text-lg text-white" /> Manage Coupons
                                </NavLink>
                            </li>
                        </>
                    )}
                </ul>
            </div>
        </div>
    );
};

export default DashboardLayout;