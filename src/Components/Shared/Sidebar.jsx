// src/Components/Shared/Sidebar.jsx
import React from 'react';
import { NavLink } from 'react-router';
import { FaHome, FaUser, FaPlus, FaList, FaUsers, FaFileAlt, FaCoins } from 'react-icons/fa';
import useUserRole from '../../Hooks/useUserRole'; // <-- This uses TanStack + AxiosSecure

const Sidebar = () => {
    const { role } = useUserRole();


    // if (isLoading) {
    //     return <div className="p-6">Loading...</div>;
    // }

    return (
        <div className="w-72 min-h-screen bg-base-200 p-6 space-y-4 shadow-lg">
            <h2 className="text-2xl font-bold mb-6 text-primary">Dashboard</h2>

            {/* Common for All Roles */}
            <div className='grid grid-cols-1'>

                <NavLink to="/dashboard" className="btn btn-ghost justify-start">
                    <FaHome className="mr-2" /> Home
                </NavLink>
                <NavLink to="/dashboard/profile" className="btn btn-ghost justify-start">
                    <FaUser className="mr-2" /> Profile
                </NavLink>
            </div>

            {/* Donor */}
            {role === 'donor' && (
                <div className='grid grid-cols-1'>
                    <NavLink to="/dashboard/create-donation-request" className="btn btn-ghost justify-start">
                        <FaPlus className="mr-2" /> Create Request
                    </NavLink>
                    <NavLink to="/dashboard/my-donation-requests" className="btn btn-ghost justify-start">
                        <FaList className="mr-2" /> My Requests
                    </NavLink>
                </div>
            )}

            {/* Admin */}
            {role === 'admin' && (
                <div className='grid grid-cols-1'>
                    <NavLink to="/dashboard/all-users" className="btn btn-ghost justify-start">
                        <FaUsers className="mr-2" /> All Users
                    </NavLink>
                    <NavLink to="/dashboard/all-blood-donation-request" className="btn btn-ghost justify-start">
                        <FaList className="mr-2" /> All Requests
                    </NavLink>
                    <NavLink to="/dashboard/content-management" className="btn btn-ghost justify-start">
                        <FaFileAlt className="mr-2" /> Blog Manage
                    </NavLink>
                    <NavLink to="/dashboard/content-management/add-blog" className="btn btn-ghost justify-start">
                        <FaPlus className="mr-2" /> Add Blog
                    </NavLink>
                    <NavLink to="/dashboard/funding" className="btn btn-ghost justify-start">
                        <FaCoins className="mr-2" /> Funding
                    </NavLink>
                </div>
            )}

            {/* Volunteer */}
            {role === 'volunteer' && (
                <>
                    <NavLink to="/dashboard/all-blood-donation-request" className="btn btn-ghost justify-start">
                        <FaList className="mr-2" /> All Requests
                    </NavLink>
                    <NavLink to="/dashboard/content-management" className="btn btn-ghost justify-start">
                        <FaFileAlt className="mr-2" /> Blog Manage
                    </NavLink>
                </>
            )}
        </div>
    );
};

export default Sidebar;
