import React from 'react';
import { createBrowserRouter } from 'react-router';

// Layouts
import Layout from '../Layout/Layout';
import DashboardLayout from '../Layout/DashboardLayout';

// Auth
import PrivateRoute from '../PrivateRoute/PrivateRoute';

// Error
import ErrorPage from '../ErrorPage/ErrorPage';

// Public Pages
import Home from '../pages/Home/Home';
import Login from '../pages/Login/Login';
import Signup from '../pages/Signup/Signup';
import Blogs from '../pages/Blogs/Blogs';
import BlogDetails from '../pages/Blogs/BlogDetails';
import Search from '../pages/Search/Search';
import DonationRequests from '../pages/Donations/DonationRequests';
import DonationRequestDetails from '../pages/Donations/DonationRequestDetails';

// Dashboard Pages (Private)
import DashboardHome from '../pages/Dashboard/Home';
import Profile from '../pages/Dashboard/Profile';
import CreateDonationRequest from '../pages/Dashboard/Donor/CreateDonationRequest';
import MyDonationRequests from '../pages/Dashboard/Donor/MyDonationRequests';
import AllUsers from '../pages/Dashboard/Admin/AllUsers';
import ContentManagement from '../pages/Dashboard/Admin/ContentManagement';
import AddBlog from '../pages/Dashboard/Admin/AddBlog';
import Funding from '../pages/Dashboard/Funding';
import EditDonationRequest from '../pages/Dashboard/EditDonationRequest';
import FundCheckoutWrapper from '../pages/Funding/FundCheckoutWrapper';
import AllDonationsRouter from '../pages/Dashboard/AllDonationsRouter';

const Router = createBrowserRouter([
    {
        path: '/',
        element: <Layout />,
        errorElement: <ErrorPage />,
        children: [
            // Home Page
            { index: true, element: <Home /> },

            // Public Pages
            { path: '/donation-requests', element: <DonationRequests /> },
            { path: '/blogs', element: <Blogs /> },
            { path: '/blog/:id', element: <BlogDetails /> },
            { path: '/search', element: <Search /> },

            // Private Donation Request Details Page
            {
                path: '/donation-request/:id',
                element: (
                    <PrivateRoute>
                        <DonationRequestDetails />
                    </PrivateRoute>
                ),
            }
        ]
    },
    {
        path: '/login',
        element: <Login />
    },
    {
        path: '/signup',
        element: <Signup />
    },
    {
        path: '/dashboard',
        element: (
            <PrivateRoute>
                <DashboardLayout />
            </PrivateRoute>
        ),
        children: [
            // Dashboard Home (all roles)
            { index: true, element: <DashboardHome /> },

            // Profile Page (all roles)
            { path: 'profile', element: <Profile /> },

            // Donor-only
            { path: 'create-donation-request', element: <CreateDonationRequest /> },
            { path: 'my-donation-requests', element: <MyDonationRequests /> },


            // Admin-only
            { path: 'all-users', element: <AllUsers /> },
            { path: 'all-blood-donation-request', element: <AllDonationsRouter /> },
            { path: 'content-management', element: <ContentManagement /> },
            { path: 'content-management/add-blog', element: <AddBlog /> },



            // All roles (Funding Page)
            { path: 'funding', element: <Funding /> },
            {
                path: '/dashboard/funding/payment/:amount',
                element: <FundCheckoutWrapper />,
            }
        ]
    },
    { path: 'edit-donation-request/:id', element: <EditDonationRequest /> },
]);

export default Router;
