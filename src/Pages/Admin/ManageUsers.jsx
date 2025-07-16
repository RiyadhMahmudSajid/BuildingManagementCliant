import React from 'react';
import { useQuery } from '@tanstack/react-query';

import Swal from 'sweetalert2';
import useAxiosSecure from '../../Hooks/useAxiosSecure';

const ManageUsers = () => {
    const axiosSecure = useAxiosSecure();

    const { data: users = [], refetch, isLoading } = useQuery({
        queryKey: ['allUsers'],
        queryFn: async () => {
            const res = await axiosSecure.get('/users');
            return res.data;
        }
    });

    const handleMakeMember = async (userId) => {
        const confirm = await Swal.fire({
            title: 'Are you sure?',
            text: "You want to make this user a member?",
            icon: 'question',
            showCancelButton: true,
            confirmButtonText: 'Yes, Make Member'
        });

        if (confirm.isConfirmed) {
            try {
                const res = await axiosSecure.patch(`/users/update-role/${userId}`, {
                    role: 'member'
                });

                if (res.data.modifiedCount > 0) {
                    Swal.fire('Success', 'User is now a member!', 'success');
                    refetch(); // Refresh user list
                }
            } catch (error) {
                console.error(error);
                Swal.fire('Error', 'Failed to update user role.', 'error');
            }
        }
    };

    if (isLoading) return <p className="text-center mt-10">Loading users...</p>;

    return (
        <div className="p-6">
            <h2 className="text-2xl font-bold mb-4">Manage Users</h2>

            <div className="overflow-x-auto">
                <table className="table table-zebra w-full">
                    <thead>
                        <tr>
                            <th>#</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Current Role</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map((u, idx) => (
                            <tr key={u._id}>
                                <td>{idx + 1}</td>
                                <td>{u.name || u.displayName || 'Unknown'}</td>
                                <td>{u.email}</td>
                                <td>{u.role}</td>
                                <td>
                                    {u.role === 'user' ? (
                                        <button
                                            onClick={() => handleMakeMember(u._id)}
                                            className="btn btn-sm bg-green-600 text-white hover:bg-green-700"
                                        >
                                            Make Member
                                        </button>
                                    ) : (
                                        <button className="btn btn-sm btn-disabled">Already {u.role}</button>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ManageUsers;
