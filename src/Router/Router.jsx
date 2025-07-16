import { createBrowserRouter } from "react-router";
import RootLayout from "../layout/RootLayout";
import Home from "../Pages/Home";
import AuthLAyout from "../layout/AuthLAyout";
import Register from "../Pages/Registration/Register";
import Login from "../Pages/Registration/Login";
import ApartmentList from "../Pages/ApartmentList";
import DashbordLayout from "../layout/DashbordLayout";


export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children:[
        {
            index:true,
            Component:Home
        },
        {
          path:'/apartmentList',
          Component:ApartmentList
        }
    ]
  },
  {
    path:'/',
    Component: AuthLAyout,
    children:[
      {
        path:'login',
        Component: Login
      },
      {
        path:'register',
        Component: Register
      }
    ]
  },
  {
    path:'/dashbord',
    element:<DashbordLayout></DashbordLayout>
  }
]);