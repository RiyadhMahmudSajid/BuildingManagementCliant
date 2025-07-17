// ManageMembers.jsx
import React from 'react';
import { useQuery } from '@tanstack/react-query';
import Swal from 'sweetalert2';
import useAxiosSecure from '../../Hooks/useAxiosSecure'; // Adjust path if necessary

// React Icons
import { FaUserTimes, FaUsers, FaUserCircle } from 'react-icons/fa';

const ManageMembers = () => {
    const axiosSecure = useAxiosSecure();

    // Fetch all members only
    const { data: members = [], refetch, isLoading, isError, error } = useQuery({
        queryKey: ['membersOnly'],
        queryFn: async () => {
            const res = await axiosSecure.get('/users');
            // Ensure filtering is correct based on your user data structure
            return res.data.filter(user => user.role === 'member');
        }
    });

    // Handle Remove Member
    const handleRemoveMember = async (userId, userName) => {
        const confirm = await Swal.fire({
            title: 'Are you sure?',
            text: `You are about to downgrade ${userName} to a normal user.`,
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: 'Yes, Downgrade!',
            customClass: {
                confirmButton: 'bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded',
                cancelButton: 'bg-gray-500 hover:bg-gray-600 text-white font-bold py-2 px-4 rounded ml-2'
            },
            buttonsStyling: false // Disable default styling to use customClass
        });

        if (confirm.isConfirmed) {
            try {
                const res = await axiosSecure.patch(`/users/update-role/${userId}`, {
                    role: 'user'
                });

                if (res.data.modifiedCount > 0) {
                    Swal.fire('Success!', `${userName} has been downgraded to a user.`, 'success');
                    refetch(); // Re-fetch data to update the UI
                } else {
                    Swal.fire('Failed', 'No changes were made to the member role.', 'info');
                }
            } catch (err) {
                console.error('Error removing member:', err);
                Swal.fire('Error', err.response?.data?.message || 'Failed to remove member. Please try again.', 'error');
            }
        }
    };

    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-white">
                <p className="text-center text-xl font-semibold text-gray-700">Loading members list...</p>
            </div>
        );
    }

    if (isError) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-red-50">
                <p className="text-center text-xl font-semibold text-red-700">Error: {error.message || "Could not load members data."}</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white p-6 sm:p-10 lg:p-12">
            <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden">
                {/* Header Section */}
                <div className="bg-gradient-to-r from-orange-500 to-red-600 text-white p-8 md:p-10 flex items-center gap-4">
                    <FaUsers className="text-5xl md:text-6xl" />
                    <div>
                        <h2 className="text-3xl md:text-4xl font-extrabold mb-1">Manage Members</h2>
                        <p className="text-lg opacity-90">Oversee and manage all active members in the residency.</p>
                    </div>
                </div>

                {/* Content Section */}
                <div className="p-8 md:p-10">
                    {members.length === 0 ? (
                        <div className="flex flex-col items-center justify-center py-20 text-gray-600">
                            <FaUserCircle className="text-6xl mb-4 text-orange-500" />
                            <p className="text-xl font-semibold">No members found at the moment.</p>
                            <p className="text-md mt-2">All users are currently standard users or admins.</p>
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
                                        <th className="py-3 px-6 text-center">Action</th>
                                    </tr>
                                </thead>
                                {/* Table Body */}
                                <tbody>
                                    {members.map((member, idx) => (
                                        <tr key={member._id} className="border-b border-gray-200 last:border-b-0 hover:bg-gray-50 transition-colors">
                                            <td className="py-4 px-6 font-medium text-gray-900">{idx + 1}</td>
                                            <td className="py-4 px-6">{member.name || member.displayName || 'N/A'}</td>
                                            <td className="py-4 px-6">{member.email}</td>
                                            <td className="py-4 px-6 text-center">
                                                <button
                                                    onClick={() => handleRemoveMember(member._id, member.name || member.displayName)}
                                                    className="btn btn-sm bg-red-500 text-white hover:bg-red-600 transition-colors duration-200 shadow-md transform hover:scale-105 flex items-center gap-1 mx-auto"
                                                >
                                                    <FaUserTimes /> Remove Member
                                                </button>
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

export default ManageMembers;