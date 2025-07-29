// src/Layout/DashboardLayout.jsx
import React from 'react';
import { Outlet } from 'react-router';
import Sidebar from '../Components/Shared/Sidebar';

const DashboardLayout = () => {
    return (
        <div className="drawer lg:drawer-open">
            <input id="dashboard-drawer" type="checkbox" className="drawer-toggle" />
            <div className="drawer-content flex flex-col p-4">
                {/* Toggle button for mobile */}
                <label htmlFor="dashboard-drawer" className="btn btn-primary drawer-button lg:hidden w-fit mb-4">
                    ☰
                </label>

                {/* Outlet for routed dashboard pages */}
                <Outlet />
            </div>

            <div className="drawer-side">
                <label htmlFor="dashboard-drawer" className="drawer-overlay"></label>
                <Sidebar />
            </div>
        </div>
    );
};

export default DashboardLayout;
