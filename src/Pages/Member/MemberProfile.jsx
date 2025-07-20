import React from 'react';
import { useQuery } from '@tanstack/react-query';
import useAuth from '../../Hooks/useAuth';
import useUserRole from '../../Hooks/useUserRole';
import useAxiosSecure from '../../Hooks/useAxiosSecure';
import { Navigate } from 'react-router';
import {
    FaUserCircle, FaEnvelope, FaTag, FaBuilding, FaMapMarkerAlt,
    FaDoorOpen, FaDollarSign, FaCalendarAlt, FaCheckCircle
} from 'react-icons/fa';
import { BsInfoCircleFill } from 'react-icons/bs';
import moment from 'moment'; // Optional: for date formatting

const MemberProfile = () => {
    const { user } = useAuth();
    const { role, roleLoading } = useUserRole();
    const axiosSecure = useAxiosSecure();

    // Get full agreement info from backend
    const { data: agreement = {}, isLoading: agreementLoading } = useQuery({
        queryKey: ['agreement', user?.email],
        enabled: !!user?.email && role === 'member',
        queryFn: async () => {
            const res = await axiosSecure.get(`/agreements/${user.email}`);
            return res.data;
        }
    });

    if (roleLoading || agreementLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-white">
                <p className="text-center text-xl font-semibold text-gray-700">প্রোফাইল লোড হচ্ছে...</p>
            </div>
        );
    }

    if (role !== 'member') return <Navigate to="/dashboard" replace />;

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white p-6 sm:p-10 lg:p-12">
            <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden">

                {/* Header */}
                <div className="bg-gradient-to-r from-orange-500 to-red-600 text-white p-8 md:p-10 flex items-center gap-4">
                    <FaUserCircle className="text-5xl md:text-6xl" />
                    <div>
                        <h2 className="text-3xl md:text-4xl font-extrabold mb-1">My Profile</h2>
                        <p className="text-lg opacity-90">Personal and residency information.</p>
                    </div>
                </div>

                {/* Profile Content */}
                <div className="p-8 md:p-10">
                    {/* Profile Picture */}
                    <div className="flex flex-col items-center mb-8">
                        <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-orange-400 shadow-lg mb-4">
                            {user?.photoURL ? (
                                <img src={user.photoURL} alt="Profile" className="w-full h-full object-cover" />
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

                    {/* Role Info */}
                    <div className="bg-orange-50 p-6 rounded-lg shadow-inner mb-8">
                        <h4 className="text-xl font-semibold text-orange-800 flex items-center gap-2 mb-3">
                            <FaTag className="text-2xl" /> Your Role
                        </h4>
                        <p className="text-lg text-gray-700 capitalize font-bold">{role}</p>
                        <p className="text-sm text-gray-600 mt-1">(Active member of the residency)</p>
                    </div>

                    {/* Agreement Info */}
                    <div className="bg-gray-50 p-6 rounded-lg shadow-inner mb-6">
                        <h4 className="text-xl font-semibold text-gray-800 flex items-center gap-2 mb-3">
                            <FaBuilding className="text-2xl text-orange-500" /> Residency Agreement Details
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-700">
                            <div>
                                <p className="flex items-center gap-2 mb-2">
                                    <FaCalendarAlt className="text-gray-500" /> <strong>Agreement Date:</strong> {agreement.agreementRequestDate ? moment(agreement.agreementRequestDate).format('LL') : 'N/A'}
                                </p>
                                <p className="flex items-center gap-2 mb-2">
                                    <FaMapMarkerAlt className="text-gray-500" /> <strong>Floor:</strong> {agreement.floor || 'N/A'}
                                </p>
                            </div>
                            <div>
                                <p className="flex items-center gap-2 mb-2">
                                    <FaBuilding className="text-gray-500" /> <strong>Block:</strong> {agreement.block || 'N/A'}
                                </p>
                                <p className="flex items-center gap-2 mb-2">
                                    <FaDoorOpen className="text-gray-500" /> <strong>Room No:</strong> {agreement.room || 'N/A'}
                                </p>
                            </div>
                            <div className="md:col-span-2">
                                <p className="flex items-center gap-2 mb-2">
                                    <FaDollarSign className="text-gray-500" /> <strong>Rent Amount:</strong> {agreement.rent ? `৳${agreement.rent}` : 'N/A'}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Payment Info */}
                    <div className="bg-green-50 p-6 rounded-lg shadow-inner">
                        <h4 className="text-xl font-semibold text-green-800 flex items-center gap-2 mb-3">
                            <FaCheckCircle className="text-2xl" /> Payment Information
                        </h4>
                        <p className="text-md text-gray-700 mb-2">
                            <strong>Status:</strong> <span className="capitalize">{agreement.status || 'N/A'}</span>
                        </p>
                        <p className="text-md text-gray-700 mb-2">
                            <strong>Last Paid Month:</strong> {agreement.lastPaidMonth || 'N/A'}
                        </p>
                        <p className="text-md text-gray-700 mb-2">
                            <strong>Last Paid Date:</strong> {agreement.lastPaidDate ? moment(agreement.lastPaidDate).format('LLL') : 'N/A'}
                        </p>
                        {agreement.status !== 'paid' && (
                            <p className="text-sm text-red-500 mt-2 flex items-start gap-2">
                                <BsInfoCircleFill className="mt-1 text-red-400" />
                               
                            </p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MemberProfile;
