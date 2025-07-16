import React from 'react';
import { useQuery } from "@tanstack/react-query";
import useAxiosSecure from "../../Hooks/useAxiosSecure";
import useAuth from "../../Hooks/useAuth";

// React Icons (make sure you've installed react-icons: npm install react-icons)
import { FaUserCircle, FaBuilding, FaCheckCircle, FaTimesCircle, FaUsers, FaUserFriends, FaChartBar, FaFileContract } from 'react-icons/fa';

const AdminProfile = () => {
    const { user } = useAuth();
    const axiosSecure = useAxiosSecure();

    const { data: stats = {}, isLoading, isError, error } = useQuery({
        queryKey: ["adminStats"],
        queryFn: async () => {
            const res = await axiosSecure.get("/admin-stats");
            // ✅ ডেটা পার্সিং এখানে যোগ করা হয়েছে
            const rawStats = res.data;
            return {
                totalRooms: parseFloat(rawStats.totalRooms) || 0,
                availablePercentage: parseFloat(rawStats.availablePercentage) || 0,
                unavailablePercentage: parseFloat(rawStats.unavailablePercentage) || 0,
                totalUsers: parseFloat(rawStats.totalUsers) || 0,
                totalMembers: parseFloat(rawStats.totalMembers) || 0,
                // অন্যান্য stats যদি থাকে, সেগুলোও parseFloat করুন
            };
        },
    });

    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-white">
                <p className="text-center text-xl font-semibold text-gray-700">Loading Admin Statistics...</p>
            </div>
        );
    }

    if (isError) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-red-50">
                <p className="text-center text-xl font-semibold text-red-700">Error: {error.message || "Could not load data."}</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white p-6 sm:p-10 lg:p-12">
            <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden">
                {/* Header Section for Admin Profile */}
                <div className="bg-gradient-to-r from-orange-500 to-red-600 text-white p-8 md:p-10 flex flex-col sm:flex-row items-center sm:justify-start gap-6">
                    <img
                        src={user?.photoURL || 'https://via.placeholder.com/100/FF5733/FFFFFF?text=Admin'} // Fallback placeholder
                        alt="Admin Profile"
                        className="w-28 h-28 md:w-32 md:h-32 rounded-full border-4 border-white shadow-lg object-cover"
                    />
                    <div className="text-center sm:text-left">
                        <h2 className="text-3xl md:text-4xl font-extrabold mb-1">
                            Hello, {user?.displayName || 'Admin'}!
                        </h2>
                        <p className="text-lg md:text-xl font-medium opacity-90">
                            <FaUserCircle className="inline-block mr-2 text-xl" />
                            {user?.email || 'admin@example.com'}
                        </p>
                    </div>
                </div>

                {/* Dashboard Stats Grid Section */}
                <div className="p-8 md:p-10">
                    <h3 className="text-3xl font-bold text-gray-800 mb-8 flex items-center gap-3">
                        <FaChartBar className="text-orange-500 text-4xl" />
                        Overview Statistics
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">

                        {/* Stat Card: Total Rooms */}
                        <div className="bg-blue-50 border-b-4 border-blue-400 p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 transform hover:-translate-y-1">
                            <div className="flex items-center justify-between mb-4">
                                <h4 className="text-xl font-semibold text-blue-800">Total Rooms</h4>
                                <FaBuilding className="text-4xl text-blue-500 opacity-70" />
                            </div>
                            <p className="text-4xl font-bold text-blue-600">{stats.totalRooms}</p>
                            <p className="text-sm text-gray-500 mt-2">Overall apartments in the system</p>
                        </div>

                        {/* Stat Card: Available Rooms Percentage */}
                        <div className="bg-green-50 border-b-4 border-green-400 p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 transform hover:-translate-y-1">
                            <div className="flex items-center justify-between mb-4">
                                <h4 className="text-xl font-semibold text-green-800">Available Rooms</h4>
                                <FaCheckCircle className="text-4xl text-green-500 opacity-70" />
                            </div>
                            <p className="text-4xl font-bold text-green-600">{stats.availablePercentage.toFixed(1)}%</p>
                            <p className="text-sm text-gray-500 mt-2">Percentage of rooms currently available</p>
                        </div>

                        {/* Stat Card: Unavailable Rooms Percentage */}
                        <div className="bg-red-50 border-b-4 border-red-400 p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 transform hover:-translate-y-1">
                            <div className="flex items-center justify-between mb-4">
                                <h4 className="text-xl font-semibold text-red-800">Unavailable Rooms</h4>
                                <FaTimesCircle className="text-4xl text-red-500 opacity-70" />
                            </div>
                            <p className="text-4xl font-bold text-red-600">{stats.unavailablePercentage.toFixed(1)}%</p>
                            <p className="text-sm text-gray-500 mt-2">Percentage of rooms currently occupied</p>
                        </div>

                        {/* Stat Card: Total Users */}
                        <div className="bg-purple-50 border-b-4 border-purple-400 p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 transform hover:-translate-y-1">
                            <div className="flex items-center justify-between mb-4">
                                <h4 className="text-xl font-semibold text-purple-800">Total Users</h4>
                                <FaUsers className="text-4xl text-purple-500 opacity-70" />
                            </div>
                            <p className="text-4xl font-bold text-purple-600">{stats.totalUsers}</p>
                            <p className="text-sm text-gray-500 mt-2">All registered users on the platform</p>
                        </div>

                        {/* Stat Card: Total Members */}
                        <div className="bg-yellow-50 border-b-4 border-yellow-400 p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 transform hover:-translate-y-1">
                            <div className="flex items-center justify-between mb-4">
                                <h4 className="text-xl font-semibold text-yellow-800">Total Members</h4>
                                <FaUserFriends className="text-4xl text-yellow-500 opacity-70" />
                            </div>
                            <p className="text-4xl font-bold text-yellow-600">{stats.totalMembers}</p>
                            <p className="text-sm text-gray-500 mt-2">Users with active agreement</p>
                        </div>

                        {/* Action Card: View All Agreements */}
                        <div className="bg-gray-50 border-b-4 border-gray-400 p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 transform hover:-translate-y-1 flex flex-col justify-between">
                            <div>
                                <h4 className="text-xl font-semibold text-gray-700 mb-4 flex items-center gap-2">
                                    <FaFileContract className="text-2xl text-gray-600" />
                                    Manage Agreements
                                </h4>
                                <p className="text-sm text-gray-500">Quickly view and manage all tenant agreements.</p>
                            </div>
                            <button className="mt-4 px-4 py-2 bg-orange-500 text-white font-semibold rounded-md shadow-sm hover:bg-orange-600 transition-colors">
                                Go to Agreements
                            </button>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminProfile;