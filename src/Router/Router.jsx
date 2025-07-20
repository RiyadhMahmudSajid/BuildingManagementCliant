import { createBrowserRouter } from "react-router";
import RootLayout from "../layout/RootLayout";
import Home from "../Pages/Home";
import AuthLAyout from "../layout/AuthLAyout";
import Register from "../Pages/Registration/Register";
import Login from "../Pages/Registration/Login";
import ApartmentList from "../Pages/ApartmentList";

import Myprofile from "../Pages/Foruser/Myprofile";
import Announcements from "../Pages/Foruser/Announcements";
import MakePayment from "../Pages/Member/MakePayment";
import PaymentHistory from "../Pages/Member/PaymentHistory";
import ManageUsers from "../Pages/Admin/ManageUsers";
import PostAnnouncement from "../Pages/Admin/PostAnnouncement";
import ManageAgreements from "../Pages/Admin/ManageAgreements";
import AdminProfile from "../Pages/Admin/AdminProfile";
import ManageMembers from "../Pages/Admin/ManageMembers";
import AgreementRequests from "../Pages/Admin/AgreementRequests";
import ManageCoupons from "../Pages/Admin/ManageCoupons";
import PaymentPage from "../Pages/Member/PaymentPage";
import PrivateRoute from "../routes/PrivateRoute";
import DashboardLayout from "../layout/DashbordLayout";
import { Form } from "react-hook-form";
import Forbidden from "../Pages/Forbidden/Forbidden";
import MemberProfile from "../Pages/Member/MemberProfile";
import DashboardRedirect from "./DashboardRedirect";



export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      {
        index: true,
        Component: Home
      },
      {
        path: '/apartmentList',
        Component: ApartmentList
      }

    ]
  },
  {
    path: '/',
    Component: AuthLAyout,
    children: [
      {
        path: 'login',
        Component: Login
      },
      {
        path: 'register',
        Component: Register
      }
    ]
  },
  {
    path: '/dashboard',
    element: (
      <PrivateRoute>
        <DashboardLayout />
      </PrivateRoute>
    ),
    children: [
      { index: true, element: <DashboardRedirect /> },  

      // Shared
      { path: "my-profile", element: <Myprofile /> },
      { path: "announcements", element: <Announcements /> },

      // Member only
      { path: "make-payment", element: <MakePayment /> },
      { path: "payment-history", element: <PaymentHistory /> },

      // Admin only
      { path: "manage-users", element: <ManageUsers /> },
      { path: "post-announcement", element: <PostAnnouncement /> },
      { path: "manage-agreements", element: <ManageAgreements /> },
      { path: "admin-profile", element: <AdminProfile /> },
      { path: "manage-members", element: <ManageMembers /> },
      { path: "agreement-requests", element: <AgreementRequests /> },
      { path: "manage-Coupons", element: <ManageCoupons /> },
      { path: "payment-page", element: <PaymentPage /> },
      { path: "member-profile", element: <MemberProfile /> },
    ],
  }, 
  {
    path: 'forbidden',
    Component: Forbidden
  }
]);