import React from 'react';
import { useQuery } from '@tanstack/react-query';
import Swal from 'sweetalert2';
import useAxiosSecure from '../../Hooks/useAxiosSecure';

// Optional: React Icons for enhanced visuals (install: npm install react-icons)
import { FaUserCheck, FaUserTimes, FaCalendarAlt, FaDoorOpen, FaMoneyBillWave, FaCheckCircle } from 'react-icons/fa';
import { MdOutlinePendingActions } from 'react-icons/md';

const AgreementRequests = () => {
    const axiosSecure = useAxiosSecure();

    const { data: requests = {}, refetch, isLoading, isError, error } = useQuery({
        queryKey: ['agreementRequests'],
        queryFn: async () => {
            const agreementsRes = await axiosSecure.get('/agreements?status=pending&role=user');
            const usersRes = await axiosSecure.get('/users?status=pending&role=user');

            return {
                agreements: agreementsRes.data,
                users: usersRes.data,
            };
        },
    });

    const handleAccept = async (agreement) => {
        const confirm = await Swal.fire({
            title: 'Accept Agreement?',
            text: `Make ${agreement.userName} a member and confirm agreement for Room ${agreement.room}, Block ${agreement.block}?`,
            icon: 'question',
            showCancelButton: true,
            confirmButtonText: 'Yes, Accept',
            customClass: {
                confirmButton: 'bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded',
                cancelButton: 'bg-gray-500 hover:bg-gray-600 text-white font-bold py-2 px-4 rounded ml-2'
            },
            buttonsStyling: false // Disable default styling to use customClass
        });

        if (confirm.isConfirmed) {
            try {
                // Step 1: Update agreement status to 'checked'
                await axiosSecure.patch(`/agreements/${agreement._id}`, {
                    status: 'checked',
                    role: 'member' // <-- এটি agreements collection এর role field আপডেট করছে
                });
                await axiosSecure.patch(`/users/update-role-by-email`, {
                    email: agreement.userEmail, // <-- এখানে email পাঠানো হচ্ছে
                    role: 'member'
                });

                Swal.fire('Accepted!', 'Agreement accepted and user is now a member.', 'success');
                refetch();
            } catch (err) {
                console.error('Error accepting agreement:', err);
                Swal.fire('Error', err.response?.data?.message || 'Something went wrong.', 'error');
            }
        }
    };

    const handleReject = async (agreement) => {
        const confirm = await Swal.fire({
            title: 'Reject Agreement?',
            text: `Reject agreement for ${agreement.userName} (Room ${agreement.room}, Block ${agreement.block})? This action cannot be undone.`,
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: 'Yes, Reject',
            customClass: {
                confirmButton: 'bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded',
                cancelButton: 'bg-gray-500 hover:bg-gray-600 text-white font-bold py-2 px-4 rounded ml-2'
            },
            buttonsStyling: false
        });

        if (confirm.isConfirmed) {
            try {
                // It's crucial to send 'rejected' status here, not 'checked'
                await axiosSecure.patch(`/agreements/${agreement._id}`, { status: 'rejected' });

                Swal.fire('Rejected', 'Agreement rejected.', 'success');
                refetch();
            } catch (err) {
                console.error('Error rejecting agreement:', err);
                Swal.fire('Error', err.response?.data?.message || 'Something went wrong.', 'error');
            }
        }
    };

    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-white">
                <p className="text-center text-xl font-semibold text-gray-700">Loading agreement requests...</p>
            </div>
        );
    }

    if (isError) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-red-50">
                <p className="text-center text-xl font-semibold text-red-700">Error: {error.message || "Could not load agreement requests."}</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white p-6 sm:p-10 lg:p-12">
            <div className="max-w-7xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden">
                {/* Header Section */}
                <div className="bg-gradient-to-r from-orange-500 to-red-600 text-white p-8 md:p-10 flex items-center gap-4">
                    <MdOutlinePendingActions className="text-5xl md:text-6xl" />
                    <div>
                        <h2 className="text-3xl md:text-4xl font-extrabold mb-1">Agreement Requests</h2>
                        <p className="text-lg opacity-90">Manage pending tenant agreements.</p>
                    </div>
                </div>

                {/* Content Section */}
                <div className="p-8 md:p-10">
                    {requests.length === 0 ? (
                        <div className="flex flex-col items-center justify-center py-20 text-gray-600">
                            <FaCheckCircle className="text-6xl mb-4 text-green-500" />
                            <p className="text-xl font-semibold">No pending agreement requests at the moment.</p>
                            <p className="text-md mt-2">All caught up!</p>
                        </div>
                    ) : (
                        <div className="overflow-x-auto shadow-lg rounded-lg border border-gray-200">
                            <table className="table w-full text-left">
                                {/* Table Header */}
                                <thead className="bg-gray-100 text-gray-700 uppercase text-sm font-semibold">
                                    <tr>
                                        <th className="py-3 px-6">#</th>
                                        <th className="py-3 px-6">User Name</th>
                                        <th className="py-3 px-6">Email</th>
                                        <th className="py-3 px-6">Floor & Room</th>
                                        <th className="py-3 px-6">Rent</th>
                                        <th className="py-3 px-6 flex items-center gap-2"><FaCalendarAlt className="text-base" /> Request Date</th>
                                        <th className="py-3 px-6 text-center">Actions</th>
                                    </tr>
                                </thead>
                                {/* Table Body */}
                                <tbody>
                                    {requests.agreements.map((req, idx) => (
                                        <tr key={req._id} className="border-b border-gray-200 last:border-b-0 hover:bg-gray-50 transition-colors">
                                            <td className="py-4 px-6 font-medium text-gray-900">{idx + 1}</td>
                                            <td className="py-4 px-6">{req.userName}</td>
                                            <td className="py-4 px-6">{req.userEmail}</td>
                                            <td className="py-4 px-6">
                                                <div className="flex items-center gap-2">
                                                    <FaDoorOpen className="text-lg text-gray-500" />
                                                    <span>Floor: {req.floor}, Room: {req.room} ({req.block})</span>
                                                </div>
                                            </td>
                                            <td className="py-4 px-6 font-semibold text-orange-600 flex items-center gap-1">
                                                <FaMoneyBillWave className="text-lg" /> ৳{req.rent}
                                            </td>
                                            <td className="py-4 px-6 text-sm text-gray-700">
                                                {new Date(req.requestDate).toLocaleDateString('en-GB', {
                                                    day: '2-digit',
                                                    month: 'short',
                                                    year: 'numeric',
                                                })}
                                            </td>
                                            <td className="py-4 px-6 text-center">
                                                <div className="flex items-center justify-center gap-3">
                                                    <button
                                                        onClick={() => handleAccept(req)}
                                                        className="btn btn-sm bg-green-500 text-white hover:bg-green-600 transition-colors duration-200 shadow-md transform hover:scale-105 flex items-center gap-1"
                                                    >
                                                        <FaUserCheck /> Accept
                                                    </button>
                                                    <button
                                                        onClick={() => handleReject(req)}
                                                        className="btn btn-sm bg-red-500 text-white hover:bg-red-600 transition-colors duration-200 shadow-md transform hover:scale-105 flex items-center gap-1"
                                                    >
                                                        <FaUserTimes /> Reject
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default AgreementRequests;