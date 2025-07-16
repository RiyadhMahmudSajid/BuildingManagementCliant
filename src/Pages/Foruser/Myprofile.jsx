import React from 'react';
import useAuth from '../../Hooks/useAuth';
import useUserRole from '../../Hooks/useUserRole';
import { Navigate } from 'react-router';


const MyProfile = () => {
    const { user } = useAuth();
    const { role, roleLoading } = useUserRole();

    if (roleLoading) return <p className="text-center mt-10">Loading...</p>;

    // 🚫 If role is not 'user', redirect or show message
    if (role !== 'user') {
        return <Navigate to="/dashboard" />;
    }

    return (
        <div className="p-6 max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold mb-4">My Profile (User)</h2>
            <div className="bg-white shadow-md p-4 rounded-md">
                <img src={user?.photoURL} alt="Profile" className="w-24 h-24 rounded-full mx-auto mb-4" />
                <p><strong>Name:</strong> {user?.displayName}</p>
                <p><strong>Email:</strong> {user?.email}</p>
                <p><strong>Agreement Date:</strong> None</p>
                <p><strong>Rented Apartment Info:</strong></p>
                <ul className="list-disc ml-6">
                    <li>Floor: None</li>
                    <li>Block: None</li>
                    <li>Room No: None</li>
                </ul>
            </div>
        </div>
    );
};

export default MyProfile;
