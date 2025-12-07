import { createBrowserRouter } from "react-router";
import RootLayout from "../Layouts/RootLayout";
import Home from "../pages/home/Home";
import Coverage from "../pages/covarage/Coverage";
import AuthLayout from "../Layouts/AuthLayout";
import Login from "../pages/Login";
import Register from "../pages/Register";

import PrivateRoute from "./PrivateRoute";
import SendParcel from "../pages/SendParcel";
import DashboardLayout from "../pages/DashboardLayout";
import MyParcels from "../pages/MyParcels";
import Payment from "../pages/Payment";
import PaymentSuccess from "../pages/PaymentSuccess";
import PaymentCancelled from "../pages/PaymentCancelled";
import PaymentHistory from "../pages/PaymentHistory";
import Rider from "../pages/Rider";
import ApproveRiders from "../pages/ApproveRiders";
import UsersManagement from "../pages/UsersManagement";
import AdminRoute from "./AdminRoute";
import AssignRiders from "../pages/AssignRiders";
import RiderRoute from "./RiderRoute";
import AssignedDeliveries from "../pages/AssignedDeliveries";
import CompletedDeliveries from "../pages/CompletedDeliveries";
import ParcelTrack from "../pages/parcelTrack";
import DashboardHome from "../pages/DashboardHome";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout></RootLayout>,
    children: [
      {
        index: true,
        element : <Home></Home>
      },
      
  {
    path: 'rider',
    element: <PrivateRoute>
      <Rider></Rider>
    </PrivateRoute>,
    loader: () => fetch('/serviceCenter.json').then(res => res.json())
  },
      {
        path: '/coverage',
        element: <Coverage></Coverage>,
        loader : ()=> fetch('/serviceCenter.json').then(res=>res.json())
      }
    ]
  },
  {
    path:'/',
    element: <AuthLayout></AuthLayout>,
    children :[
      {
        path:'/login',
        element:<Login></Login>
      },
      {
        path:'/register',
        element:<Register></Register>
      }
    ]
  },
  {
    path: '/send-parcel',
   element: <PrivateRoute><SendParcel></SendParcel></PrivateRoute>,
    loader: () => fetch('/serviceCenter.json').then(res => res.json())

  },
  {
    path: 'parcel-track/:trackingId',
    element: <ParcelTrack></ParcelTrack>

  },
  {
    path: '/dashboard',
    element: <PrivateRoute><DashboardLayout></DashboardLayout></PrivateRoute>,
    children: [
      {
        index: true,
        element: <DashboardHome></DashboardHome>



      },
      {
        path: 'my-parcels',
        element: <MyParcels></MyParcels>
      },
      { path: 'payment/:parcelId',
        element: <Payment></Payment>

      },
      {
        path: 'payment-success',
        element: <PaymentSuccess></PaymentSuccess>
      },
      {
        path: 'payment-cancelled',
        element: <PaymentCancelled></PaymentCancelled>
      },
      {
        path: 'payment-history',
        element: <PaymentHistory></PaymentHistory>
      },
       // rider only routes
      {
        path: 'assigned-deliveries',
        element: <RiderRoute><AssignedDeliveries></AssignedDeliveries></RiderRoute>
      },
      {
        path: 'completed-deliveries',
        element: <RiderRoute><CompletedDeliveries></CompletedDeliveries></RiderRoute>
      },
      
      {
        path: 'approve-riders',
       
        element: <AdminRoute>
          <ApproveRiders></ApproveRiders>
        </AdminRoute>
      },
      
      {
        path: 'assign-riders',
       
        element: <AdminRoute>
          <AssignRiders></AssignRiders>
        </AdminRoute>
      },
      {
        path: 'users-management',
        // element: <UsersManagement></UsersManagement>
        element: <AdminRoute>
          <UsersManagement></UsersManagement>
        </AdminRoute>
      }
    ]
  }

]);