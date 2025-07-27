// src/Components/Shared/Navbar.jsx
import React, { useContext } from 'react';
import { Link, NavLink } from 'react-router-dom';
import AuthContext from '../../Auth/AuthContext';
import { Avatar, Dropdown } from 'daisyui';

const Navbar = () => {
    const { user, userLogout } = useContext(AuthContext);

    const menuItems = (
        <>
            <li><NavLink to="/donation-requests">Donation Requests</NavLink></li>
            <li><NavLink to="/blogs">Blog</NavLink></li>
            <li><NavLink to="/search">Search</NavLink></li>
        </>
    );

    return (
        <div className="navbar bg-base-100 shadow-md">
            <div className="container mx-auto flex justify-between">
                <Link to="/" className="text-xl font-bold text-primary">BloodCare</Link>

                <ul className="menu menu-horizontal px-1 hidden md:flex items-center gap-4">
                    {menuItems}
                </ul>

                <div className="flex items-center gap-4">
                    {!user ? (
                        <>
                            <Link to="/login" className="btn btn-sm btn-outline btn-primary">Login</Link>
                            <Link to="/signup" className="btn btn-sm btn-primary">Signup</Link>
                        </>
                    ) : (
                        <div className="dropdown dropdown-end">
                            <div tabIndex={0} className="btn btn-circle avatar online">
                                <div className="w-10 rounded-full">
                                    <img src={user?.photoURL || '/avatar.png'} alt="avatar" />
                                </div>
                            </div>
                            <ul
                                tabIndex={0}
                                className="mt-3 z-[1] p-2 shadow menu menu-sm dropdown-content bg-base-100 rounded-box w-48"
                            >
                                <li><Link to="/dashboard">Dashboard</Link></li>
                                <li><button onClick={userLogout}>Logout</button></li>
                            </ul>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Navbar;
