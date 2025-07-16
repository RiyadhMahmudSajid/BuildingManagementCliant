import React from 'react';

import { NavLink, Outlet } from 'react-router';
import useUserRole from '../Hooks/useUserRole';

const DashboardLayout = () => {
  const { role, roleLoading } = useUserRole();

  if (roleLoading) return <p className="text-center mt-10">Loading...</p>;

  return (
    <div className="drawer lg:drawer-open">
      <input id="my-drawer-2" type="checkbox" className="drawer-toggle" />
      <div className="drawer-content flex flex-col">
        {/* Main content */}
        <label htmlFor="my-drawer-2" className="btn btn-primary drawer-button lg:hidden">
          Open drawer
        </label>
        <Outlet /> {/* ⬅️ Render nested routes here */}
      </div>
      <div className="drawer-side">
        <label htmlFor="my-drawer-2" className="drawer-overlay"></label>
        <ul className="menu bg-base-200 text-base-content min-h-full w-80 p-4">

          {/* User Dashboard */}
          {role === 'user' && (
            <>
              <li>
                <NavLink
                  to="/dashboard/my-profile"
                  className={({ isActive }) =>
                    isActive ? 'font-bold text-blue-600' : ''
                  }
                >
                  My Profile
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/dashboard/announcements"
                  className={({ isActive }) =>
                    isActive ? 'font-bold text-blue-600' : ''
                  }
                >
                  Announcements
                </NavLink>
              </li>
            </>
          )}

          {/* Member Dashboard */}
          {role === 'member' && (
            <>
              <li>
                <NavLink
                  to="/dashboard/my-profile"
                  className={({ isActive }) =>
                    isActive ? 'font-bold text-blue-600' : ''
                  }
                >
                  My Profile
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/dashboard/make-payment"
                  className={({ isActive }) =>
                    isActive ? 'font-bold text-blue-600' : ''
                  }
                >
                  Make Payment
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/dashboard/payment-history"
                  className={({ isActive }) =>
                    isActive ? 'font-bold text-blue-600' : ''
                  }
                >
                  Payment History
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/dashboard/announcements"
                  className={({ isActive }) =>
                    isActive ? 'font-bold text-blue-600' : ''
                  }
                >
                  Announcements
                </NavLink>
              </li>
            </>
          )}

          {/* Admin Dashboard */}
          {role === 'admin' && (
            <>
              <li>
                <NavLink
                  to="/dashboard/admin-profile"
                  className={({ isActive }) =>
                    isActive ? 'font-bold text-blue-600' : ''
                  }
                >
                  Admine Profile
                </NavLink>
              </li>
              <li>
                <NavLink to="/dashboard/manage-members">Manage Members</NavLink>
              </li>
              <li>
                <NavLink
                  to="/dashboard/manage-users"
                  className={({ isActive }) =>
                    isActive ? 'font-bold text-blue-600' : ''
                  }
                >
                  Manage Users
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/dashboard/post-announcement"
                  className={({ isActive }) =>
                    isActive ? 'font-bold text-blue-600' : ''
                  }
                >
                  Post Announcement
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/dashboard/manage-agreements"
                  className={({ isActive }) =>
                    isActive ? 'font-bold text-blue-600' : ''
                  }
                >
                  Manage Agreements
                </NavLink>
              </li>
            </>
          )}

        </ul>
      </div>
    </div>
  );
};

export default DashboardLayout;