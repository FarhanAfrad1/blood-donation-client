// src/pages/Dashboard/Home.jsx
import React from 'react';
import useUserRole from '../../Hooks/useUserRole';
import useAxiosSecure from '../../Hooks/useAxiosSecure';
import { useQuery } from '@tanstack/react-query';
import { FaUsers, FaCoins, FaTint } from 'react-icons/fa';
import { useContext } from 'react';
import AuthContext from '../../Auth/AuthContext';

const DashboardHome = () => {
    const { user } = useContext(AuthContext);
    const { role, isLoading: roleLoading } = useUserRole();
    const axiosSecure = useAxiosSecure();

    const { data: stats = {}, isLoading: statsLoading } = useQuery({
        queryKey: ['admin-stats'],
        enabled: role === 'admin' && !!axiosSecure,
        queryFn: async () => {
            const res = await axiosSecure.get('/api/admin-dashboard-stats');
            return res.data;
        }
    });

    if (roleLoading || (role === 'admin' && statsLoading)) {
        return <div className="p-6">Loading...</div>;
    }

    return (
        <div>
            <h2 className="text-3xl font-bold mb-6 text-primary">
                Welcome, {user?.displayName || user?.email}
            </h2>

            {/* Admin Stats */}
            {role === 'admin' && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="card bg-base-100 border shadow p-6 text-center">
                        <FaUsers className="text-4xl text-blue-500 mx-auto mb-2" />
                        <p className="text-xl font-semibold">Total Users</p>
                        <p className="text-3xl">{stats.usersCount}</p>
                    </div>
                    <div className="card bg-base-100 border shadow p-6 text-center">
                        <FaTint className="text-4xl text-red-500 mx-auto mb-2" />
                        <p className="text-xl font-semibold">Total Requests</p>
                        <p className="text-3xl">{stats.donationsCount}</p>
                    </div>
                    <div className="card bg-base-100 border shadow p-6 text-center">
                        <FaCoins className="text-4xl text-yellow-500 mx-auto mb-2" />
                        <p className="text-xl font-semibold">Total Funds</p>
                        <p className="text-3xl">${stats.totalFundAmount}</p>
                    </div>
                </div>
            )}

            {/* Donor Welcome */}
            {role === 'donor' && (
                <p className="mt-4 text-lg text-gray-700">
                    You can create blood requests and see your latest donation activity here.
                </p>
            )}

            {/* Volunteer Welcome */}
            {role === 'volunteer' && (
                <p className="mt-4 text-lg text-gray-700">
                    You are authorized to manage blood requests and blog content.
                </p>
            )}
        </div>
    );
};

export default DashboardHome;
