import React from 'react';
import { Navigate, Outlet } from 'react-router';
import useUserRole from '../Hooks/useUserRole';


const DashboardRedirect = () => {
  const { role, roleLoading } = useUserRole();

  if (roleLoading) {
    return <p>Loading...</p>;
  }

  if (role === 'user') {
    return <Navigate to="/dashboard/my-profile" replace />;
  }

  if (role === 'member') {
    return <Navigate to="/dashboard/member-profile" replace />;
  }

  if (role === 'admin') {
    return <Navigate to="/dashboard/admin-profile" replace />;
  }

  // যদি role না মেলে, তাহলে একধরনের fallback
  return <Navigate to="/" replace />;
};

export default DashboardRedirect;
