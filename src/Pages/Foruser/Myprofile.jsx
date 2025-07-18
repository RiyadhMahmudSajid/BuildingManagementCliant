import React from 'react';
import useAuth from '../../Hooks/useAuth';
import useUserRole from '../../Hooks/useUserRole';
import { Navigate } from 'react-router'; // Changed to 'react-router-dom' for Navigate

// React Icons
import { FaUserCircle, FaEnvelope, FaTag, FaBuilding, FaMapMarkerAlt, FaDoorOpen, FaDollarSign, FaCalendarAlt } from 'react-icons/fa';
import { BsInfoCircleFill } from 'react-icons/bs'; // For info icon

const MyProfile = () => {
    const { user } = useAuth();
    const { role, roleLoading } = useUserRole();

    // Placeholder data for un-agreed user.
    // In a real app, you might fetch agreement details for members.
    const agreementDetails = {
        agreementDate: 'N/A',
        floor: 'N/A',
        block: 'N/A',
        room: 'N/A',
        rent: 'N/A',
        status: 'pending' // Or 'none' if no agreement requested
    };

    if (roleLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-white">
                <p className="text-center text-xl font-semibold text-gray-700">Loading user profile...</p>
            </div>
        );
    }

    // If role is not 'user', this component is not meant for them.
    // You should have separate profile components for 'member' and 'admin'.
    // For now, it redirects. Consider showing a specific message or different content.
    if (role !== 'user') {
        // This is a basic redirection. In a real app, you might want to show different content
        // or redirect to a more generic dashboard if specific profile pages don't exist yet.
        return <Navigate to="/dashboard" replace />;
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white p-6 sm:p-10 lg:p-12">
            <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden">
                {/* Header Section */}
                <div className="bg-gradient-to-r from-orange-500 to-red-600 text-white p-8 md:p-10 flex items-center gap-4">
                    <FaUserCircle className="text-5xl md:text-6xl" />
                    <div>
                        <h2 className="text-3xl md:text-4xl font-extrabold mb-1">My Profile</h2>
                        <p className="text-lg opacity-90">Personal information and residency status.</p>
                    </div>
                </div>

                {/* Profile Content */}
                <div className="p-8 md:p-10">
                    <div className="flex flex-col items-center mb-8">
                        <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-orange-400 shadow-lg mb-4">
                            {user?.photoURL ? (
                                <img
                                    src={user.photoURL}
                                    alt="Profile"
                                    className="w-full h-full object-cover"
                                />
                            ) : (
                                <div className="w-full h-full bg-gray-200 flex items-center justify-center text-gray-500 text-6xl">
                                    <FaUserCircle />
                                </div>
                            )}
                        </div>
                        <h3 className="text-2xl font-bold text-gray-800">{user?.displayName || 'User Name N/A'}</h3>
                        <p className="text-md text-gray-600 flex items-center gap-2 mt-1">
                            <FaEnvelope className="text-orange-500" /> {user?.email || 'Email N/A'}
                        </p>
                    </div>

                    {/* Role Information */}
                    <div className="bg-orange-50 p-6 rounded-lg shadow-inner mb-8">
                        <h4 className="text-xl font-semibold text-orange-800 flex items-center gap-2 mb-3">
                            <FaTag className="text-2xl" /> Your Role
                        </h4>
                        <p className="text-lg text-gray-700 capitalize">
                            <span className="font-bold">{role}</span>
                            {role === 'user' && (
                                <span className="ml-2 text-gray-600 text-sm"> (Awaiting agreement for residency.)</span>
                            )}
                            {role === 'member' && (
                                <span className="ml-2 text-gray-600 text-sm"> (Active member of the residency.)</span>
                            )}
                            {role === 'admin' && (
                                <span className="ml-2 text-gray-600 text-sm"> (Administrator of the residency.)</span>
                            )}
                        </p>
                    </div>

                    {/* Agreement and Apartment Info (for 'user' role, showing "None" placeholders) */}
                    <div className="bg-gray-50 p-6 rounded-lg shadow-inner">
                        <h4 className="text-xl font-semibold text-gray-800 flex items-center gap-2 mb-3">
                            <FaBuilding className="text-2xl text-orange-500" /> Residency Agreement Details
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-700">
                            <div>
                                <p className="flex items-center gap-2 mb-2">
                                    <FaCalendarAlt className="text-gray-500" /> <strong>Agreement Date:</strong> {agreementDetails.agreementDate}
                                </p>
                                <p className="flex items-center gap-2 mb-2">
                                    <FaMapMarkerAlt className="text-gray-500" /> <strong>Floor:</strong> {agreementDetails.floor}
                                </p>
                            </div>
                            <div>
                                <p className="flex items-center gap-2 mb-2">
                                    <FaBuilding className="text-gray-500" /> <strong>Block:</strong> {agreementDetails.block}
                                </p>
                                <p className="flex items-center gap-2 mb-2">
                                    <FaDoorOpen className="text-gray-500" /> <strong>Room No:</strong> {agreementDetails.room}
                                </p>
                            </div>
                            <div className="md:col-span-2">
                                <p className="flex items-center gap-2 mb-2">
                                    <FaDollarSign className="text-gray-500" /> <strong>Rent Amount:</strong> {agreementDetails.rent}
                                </p>
                            </div>
                        </div>
                        {role === 'user' && ( // Only show this message for 'user' role
                            <p className="text-sm text-gray-500 mt-4 flex items-start gap-2">
                                <BsInfoCircleFill className="mt-1 text-blue-500" />
                                Your agreement details will appear here once your agreement request is accepted by the admin.
                            </p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MyProfile;