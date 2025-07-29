// src/pages/Dashboard/Home.jsx
import React, { useContext } from 'react';
import useUserRole from '../../Hooks/useUserRole';
import useAxiosSecure from '../../Hooks/useAxiosSecure';
import { useQuery } from '@tanstack/react-query';
import { FaUsers, FaCoins, FaTint } from 'react-icons/fa';
import AuthContext from '../../Auth/AuthContext';
import { useNavigate } from 'react-router';

const DashboardHome = () => {
    const { user } = useContext(AuthContext);
    const { role, isLoading: roleLoading } = useUserRole();
    const axiosSecure = useAxiosSecure();
    const navigate = useNavigate();

    const { data: stats = {}, isLoading: statsLoading } = useQuery({
        queryKey: ['admin-stats'],
        enabled: role === 'admin' || role === "volunteer",
        queryFn: async () => {
            const res = await axiosSecure.get('/api/admin-dashboard-stats');
            return res.data;
        }
    });

    const {
        data: recentDonations = [],
    } = useQuery({
        queryKey: ["my-donation-requests", user?.email],
        enabled: !!user?.email && !!axiosSecure,
        queryFn: async () => {
            const res = await axiosSecure.get(`/api/donations?email=${user.email}`);
            return res.data.slice(-3).reverse();
        },
    });
    console.log(recentDonations);
    const { data: userProfile = {}, isLoading } = useQuery({
        queryKey: ["user-profile", user?.email],
        enabled: !!user?.email && !!axiosSecure,
        queryFn: async () => {
            const res = await axiosSecure.get(`/get-users?email=${user.email}`);
            return res.data;
        },
    });



    if (roleLoading || (role === 'admin' && statsLoading)) {
        return <div className="p-6">Loading...</div>;
    }

    if (isLoading) return <div className="p-6">Loading User...</div>;

    return (
        <div>
            <h2 className="text-3xl font-bold mb-6 text-primary">
                Welcome, {userProfile?.name || user?.email}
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

            {/* Donor Section */}
            {role === 'donor' && (
                <div className="mt-6">
                    <p className="text-lg text-gray-700 mb-4">
                        You can create blood requests and see your latest donation activity here.
                    </p>

                    {recentDonations.length > 0 && (
                        <div>
                            <h3 className="text-xl font-bold mb-2">Your Recent Donation Requests</h3>
                            <div className="overflow-x-auto">
                                <table className="table table-zebra w-full">
                                    <thead>
                                        <tr>
                                            <th>Date</th>
                                            <th>Patient Name</th>
                                            <th>Hospital</th>
                                            <th>Status</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {recentDonations.map((donation, index) => (
                                            <tr key={index}>
                                                <td>{new Date(donation.donationDate).toLocaleDateString()}</td>
                                                <td>{donation.recipientName}</td>
                                                <td>{donation.hospitalName}</td>
                                                <td className="capitalize">{donation.status}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                            <div className="mt-4 text-right">
                                <button
                                    className="btn btn-outline btn-primary"
                                    onClick={() => navigate('/dashboard/my-donation-requests')}
                                >
                                    View My All Requests
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            )}

            {/* Volunteer Welcome */}
            {
                role === "volunteer" && (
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
                )
            }
        </div>
    );
};

export default DashboardHome;
