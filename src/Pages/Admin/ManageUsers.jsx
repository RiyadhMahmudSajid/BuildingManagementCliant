import React from 'react';
import { useQuery } from '@tanstack/react-query';
import Swal from 'sweetalert2';
import useAxiosSecure from '../../Hooks/useAxiosSecure'; // Adjust path if necessary

// React Icons
import { FaUsersCog, FaUserPlus, FaUser, FaCheckCircle } from 'react-icons/fa';

const ManageUsers = () => {
    const axiosSecure = useAxiosSecure();

    const { data: users = [], refetch, isLoading, isError, error } = useQuery({
        queryKey: ['allUsers'],
        queryFn: async () => {
            const res = await axiosSecure.get('/users');
            return res.data;
        }
    });

    const handleMakeMember = async (userId, userName) => {
        const confirm = await Swal.fire({
            title: 'Make Member?',
            text: `Do you want to make ${userName} a member?`,
            icon: 'question',
            showCancelButton: true,
            confirmButtonText: 'Yes, Make Member!',
            customClass: {
                confirmButton: 'bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded',
                cancelButton: 'bg-gray-500 hover:bg-gray-600 text-white font-bold py-2 px-4 rounded ml-2'
            },
            buttonsStyling: false // Disable default styling to use customClass
        });

        if (confirm.isConfirmed) {
            try {
                const res = await axiosSecure.patch(`/users/update-role/${userId}`, {
                    role: 'member'
                });

                if (res.data.modifiedCount > 0) {
                    Swal.fire('Success!', `${userName} is now a member!`, 'success');
                    refetch(); // Refresh user list
                } else {
                    Swal.fire('Info', 'User role was already set to member or no change occurred.', 'info');
                }
            } catch (err) {
                console.error('Error making member:', err);
                Swal.fire('Error', err.response?.data?.message || 'Failed to update user role. Please try again.', 'error');
            }
        }
    };

    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-white">
                <p className="text-center text-xl font-semibold text-gray-700">Loading user list...</p>
            </div>
        );
    }

    if (isError) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-red-50">
                <p className="text-center text-xl font-semibold text-red-700">Error: {error.message || "Could not load user data."}</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white p-6 sm:p-10 lg:p-12">
            <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden">
                {/* Header Section */}
                <div className="bg-gradient-to-r from-orange-500 to-red-600 text-white p-8 md:p-10 flex items-center gap-4">
                    <FaUsersCog className="text-5xl md:text-6xl" />
                    <div>
                        <h2 className="text-3xl md:text-4xl font-extrabold mb-1">Manage All Users</h2>
                        <p className="text-lg opacity-90">View and assign roles to all users in the system.</p>
                    </div>
                </div>

                {/* Content Section */}
                <div className="p-8 md:p-10">
                    {users.length === 0 ? (
                        <div className="flex flex-col items-center justify-center py-20 text-gray-600">
                            <FaUser className="text-6xl mb-4 text-orange-500" />
                            <p className="text-xl font-semibold">No users found.</p>
                            <p className="text-md mt-2">The user database appears to be empty.</p>
                        </div>
                    ) : (
                        <div className="overflow-x-auto shadow-lg rounded-lg border border-gray-200">
                            <table className="table w-full text-left">
                                {/* Table Header */}
                                <thead className="bg-gray-100 text-gray-700 uppercase text-sm font-semibold">
                                    <tr>
                                        <th className="py-3 px-6">#</th>
                                        <th className="py-3 px-6">Name</th>
                                        <th className="py-3 px-6">Email</th>
                                        <th className="py-3 px-6">Current Role</th>
                                        <th className="py-3 px-6 text-center">Action</th>
                                    </tr>
                                </thead>
                                {/* Table Body */}
                                <tbody>
                                    {users.map((u, idx) => (
                                        <tr key={u._id} className="border-b border-gray-200 last:border-b-0 hover:bg-gray-50 transition-colors">
                                            <td className="py-4 px-6 font-medium text-gray-900">{idx + 1}</td>
                                            <td className="py-4 px-6">{u.name || u.displayName || 'Unknown'}</td>
                                            <td className="py-4 px-6">{u.email}</td>
                                            <td className="py-4 px-6">
                                                <span className={`badge ${u.role === 'admin' ? 'badge-primary' : u.role === 'member' ? 'badge-info' : 'badge-neutral'} text-white font-semibold capitalize`}>
                                                    {u.role}
                                                </span>
                                            </td>
                                            <td className="py-4 px-6 text-center">
                                                {u.role === 'user' ? (
                                                    <button
                                                        onClick={() => handleMakeMember(u._id, u.name || u.displayName)}
                                                        className="btn btn-sm py-5 bg-green-500 text-white hover:bg-green-600 transition-colors duration-200 shadow-md transform hover:scale-105 flex items-center gap-1 mx-auto"
                                                    >
                                                        <FaUserPlus /> Make Member
                                                    </button>
                                                ) : (
                                                    <button className="btn btn-sm btn-disabled py-5 bg-gray-300 text-gray-600 cursor-not-allowed flex items-center gap-1 mx-auto">
                                                        <FaCheckCircle /> Already {u.role}
                                                    </button>
                                                )}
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

export default ManageUsers;