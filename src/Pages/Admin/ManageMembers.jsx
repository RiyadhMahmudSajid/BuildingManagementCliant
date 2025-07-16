// ManageMembers.jsx
import React from 'react';
import { useQuery } from '@tanstack/react-query';
import Swal from 'sweetalert2';
import useAxiosSecure from '../../Hooks/useAxiosSecure';


const ManageMembers = () => {
  const axiosSecure = useAxiosSecure();

  // Fetch all members only
  const { data: members = [], refetch, isLoading } = useQuery({
    queryKey: ['membersOnly'],
    queryFn: async () => {
      const res = await axiosSecure.get('/users');
      return res.data.filter(user => user.role === 'member');
    }
  });

  // Handle Remove Member
  const handleRemoveMember = async (userId) => {
    const confirm = await Swal.fire({
      title: 'Are you sure?',
      text: "This member will be downgraded to a normal user.",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, Remove'
    });

    if (confirm.isConfirmed) {
      try {
        const res = await axiosSecure.patch(`/users/update-role/${userId}`, {
          role: 'user'
        });

        if (res.data.modifiedCount > 0) {
          Swal.fire('Success', 'Member removed successfully.', 'success');
          refetch();
        }
      } catch (error) {
        console.error(error);
        Swal.fire('Error', 'Failed to remove member.', 'error');
      }
    }
  };

  if (isLoading) return <p className="text-center mt-10">Loading members...</p>;

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Manage Members</h2>

      <div className="overflow-x-auto">
        <table className="table table-zebra w-full">
          <thead>
            <tr>
              <th>#</th>
              <th>User Name</th>
              <th>Email</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {members.map((member, idx) => (
              <tr key={member._id}>
                <td>{idx + 1}</td>
                <td>{member.name || member.displayName || 'N/A'}</td>
                <td>{member.email}</td>
                <td>
                  <button
                    onClick={() => handleRemoveMember(member._id)}
                    className="btn btn-sm bg-red-600 text-white hover:bg-red-700"
                  >
                    Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageMembers;
