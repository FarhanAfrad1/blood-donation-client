// src/Components/Shared/Sidebar.jsx
import React, { useContext } from 'react';
import { NavLink, useNavigate } from 'react-router';
import {
    FaHome, FaUser, FaPlus, FaList,
    FaUsers, FaFileAlt, FaCoins, FaSignOutAlt
} from 'react-icons/fa';
import useUserRole from '../../Hooks/useUserRole';
import AuthContext from '../../Auth/AuthContext';
import Swal from 'sweetalert2';

const Sidebar = () => {
    const { role } = useUserRole();
    const { userLogout } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        Swal.fire({
            title: 'Are you sure?',
            text: "You want to logout?",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#d33',
            cancelButtonColor: '#3085d6',
            confirmButtonText: 'Yes, logout'
        }).then((result) => {
            if (result.isConfirmed) {
                userLogout()
                    .then(() => {
                        Swal.fire('Logged out!', 'You have been logged out.', 'success').then(() => {
                            navigate('/', { replace: true });
                        });
                    })
                    .catch((err) => {
                        Swal.fire('Error', err.message, 'error');
                    });
            }
        });
    };

    const handleDrawerClose = () => {
        const drawerCheckbox = document.getElementById('dashboard-drawer');
        if (drawerCheckbox) drawerCheckbox.checked = false;
    };

    return (
        <div className="w-72 min-h-screen bg-base-200 p-6 space-y-4 shadow-lg">
            <h2 className="text-2xl font-bold mb-6 text-primary">Dashboard</h2>

            {/* Common for All Roles */}
            <div className='grid grid-cols-1'>
                <NavLink to="/dashboard" onClick={handleDrawerClose} className="btn btn-ghost justify-start">
                    <FaHome className="mr-2" /> Home
                </NavLink>
                <NavLink to="/dashboard/profile" onClick={handleDrawerClose} className="btn btn-ghost justify-start">
                    <FaUser className="mr-2" /> Profile
                </NavLink>
            </div>

            {/* Donor */}
            {role === 'donor' && (
                <div className='grid grid-cols-1'>
                    <NavLink to="/dashboard/create-donation-request" onClick={handleDrawerClose} className="btn btn-ghost justify-start">
                        <FaPlus className="mr-2" /> Create Request
                    </NavLink>
                    <NavLink to="/dashboard/my-donation-requests" onClick={handleDrawerClose} className="btn btn-ghost justify-start">
                        <FaList className="mr-2" /> My Requests
                    </NavLink>
                </div>
            )}

            {/* Admin */}
            {role === 'admin' && (
                <div className='grid grid-cols-1'>
                    <NavLink to="/dashboard/all-users" onClick={handleDrawerClose} className="btn btn-ghost justify-start">
                        <FaUsers className="mr-2" /> All Users
                    </NavLink>
                    <NavLink to="/dashboard/all-blood-donation-request" onClick={handleDrawerClose} className="btn btn-ghost justify-start">
                        <FaList className="mr-2" /> All Requests
                    </NavLink>
                    <NavLink to="/dashboard/content-management" onClick={handleDrawerClose} className="btn btn-ghost justify-start">
                        <FaFileAlt className="mr-2" /> Blog Manage
                    </NavLink>
                    <NavLink to="/dashboard/content-management/add-blog" onClick={handleDrawerClose} className="btn btn-ghost justify-start">
                        <FaPlus className="mr-2" /> Add Blog
                    </NavLink>
                </div>
            )}

            {/* Volunteer */}
            {role === 'volunteer' && (
                <>
                    <NavLink to="/dashboard/all-blood-donation-request" onClick={handleDrawerClose} className="btn btn-ghost justify-start">
                        <FaList className="mr-2" /> All Requests
                    </NavLink>
                    <NavLink to="/dashboard/content-management" onClick={handleDrawerClose} className="btn btn-ghost justify-start">
                        <FaFileAlt className="mr-2" /> Blog Manage
                    </NavLink>
                </>
            )}

            {/* Funding (All roles) */}
            <NavLink to="/dashboard/funding" onClick={handleDrawerClose} className="btn btn-ghost justify-start">
                <FaCoins className="mr-2" /> Funding
            </NavLink>

            {/* Logout */}
            <div className="pt-6 border-t border-base-300">
                <button
                    onClick={handleLogout}
                    className="btn btn-outline btn-error w-full justify-start"
                >
                    <FaSignOutAlt className="mr-2" /> Logout
                </button>
            </div>
        </div>
    );
};

export default Sidebar;
