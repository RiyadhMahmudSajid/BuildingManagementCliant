// ManageMembers.jsx
import React from 'react';
import { useQuery } from '@tanstack/react-query';
import Swal from 'sweetalert2';


// Icons
import { FaUserTimes, FaUsers, FaUserCircle } from 'react-icons/fa';
import useAxiosSecure from '../../Hooks/useAxiosSecure';

const ManageMembers = () => {
    const axiosSecure = useAxiosSecure();

    // Fetch members from agreements collection
    const { data: members = [], refetch, isLoading, isError, error } = useQuery({
        queryKey: ['membersOnly'],
        queryFn: async () => {
            const res = await axiosSecure.get('/agreements?role=member');
            return res.data;
        }
    });

    // Handle Remove Member
    const handleRemoveMember = async (memberId, userName , userEmail) => {
        const confirm = await Swal.fire({
            title: 'Are you sure?',
            text: `You are about to remove ${userName} from member role.`,
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: 'Yes, Remove',
            customClass: {
                confirmButton: 'bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded',
                cancelButton: 'bg-gray-500 hover:bg-gray-600 text-white font-bold py-2 px-4 rounded ml-2'
            },
            buttonsStyling: false
        });

        if (confirm.isConfirmed) {
            try {
                const res = await axiosSecure.patch(`/agreements/${memberId}`, {
                    role: 'user'
                });
                await axiosSecure.patch(`/users/update-role-by-email`, {
                    email: userEmail, // <-- এখানে email পাঠানো হচ্ছে
                    role: 'member'
                });

                if (res.data.modifiedCount > 0) {
                    Swal.fire('Success!', `${userName} is now a normal user.`, 'success');
                    refetch();
                } else {
                    Swal.fire('No Change', 'Member role was not changed.', 'info');
                }
            } catch (err) {
                console.error(err);
                Swal.fire('Error', 'Something went wrong.', 'error');
            }
        }
    };

    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-white">
                <p className="text-xl font-semibold text-gray-700">Loading members...</p>
            </div>
        );
    }

    if (isError) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-red-50">
                <p className="text-xl font-semibold text-red-700">Error: {error.message || "Couldn't load data"}</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white p-6 sm:p-10 lg:p-12">
            <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden">
                <div className="bg-gradient-to-r from-orange-500 to-red-600 text-white p-8 flex items-center gap-4">
                    <FaUsers className="text-5xl" />
                    <div>
                        <h2 className="text-3xl font-bold">Manage Members</h2>
                        <p className="text-md">View and manage all active members.</p>
                    </div>
                </div>

                <div className="p-8">
                    {members.length === 0 ? (
                        <div className="flex flex-col items-center py-20 text-gray-600">
                            <FaUserCircle className="text-6xl mb-4 text-orange-500" />
                            <p className="text-xl font-semibold">No members found.</p>
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="table w-full text-left">
                                <thead className="bg-gray-100 text-gray-700 text-sm font-semibold uppercase">
                                    <tr>
                                        <th className="py-3 px-6">#</th>
                                        <th className="py-3 px-6">Name</th>
                                        <th className="py-3 px-6">Email</th>
                                        <th className="py-3 px-6">Floor</th>
                                        <th className="py-3 px-6">Apartment</th>
                                        <th className="py-3 px-6">Rent</th>
                                        <th className="py-3 px-6 text-center">Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {members.map((member, idx) => (
                                        <tr key={member._id} className="hover:bg-gray-50 border-b">
                                            <td className="py-4 px-6">{idx + 1}</td>
                                            <td className="py-4 px-6">{member.userName || 'N/A'}</td>
                                            <td className="py-4 px-6">{member.userEmail}</td>
                                            <td className="py-4 px-6">{member.floor}</td>
                                            <td className="py-4 px-6">{member.apartmentNo}</td>
                                            <td className="py-4 px-6">{member.rent}</td>
                                            <td className="py-4 px-6 text-center">
                                                <button
                                                    onClick={() => handleRemoveMember(member._id, member.userName ,member.userEmail)}
                                                    className="btn btn-sm bg-red-500 text-white hover:bg-red-600 transition-all duration-200 shadow-md transform hover:scale-105 flex items-center gap-1 mx-auto"
                                                >
                                                    <FaUserTimes /> Remove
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
