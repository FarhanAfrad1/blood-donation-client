// src/pages/Dashboard/Admin/AllUsers.jsx
import React from 'react';
import { useQuery } from '@tanstack/react-query';
import useAxiosSecure from '../../../Hooks/useAxiosSecure';
import Swal from 'sweetalert2';

const AllUsers = () => {
    const axiosSecure = useAxiosSecure();

    // Fetch all users (admin-only)
    const { data: users = [], isLoading, refetch } = useQuery({
        queryKey: ['all-users'],
        enabled: !!axiosSecure,
        queryFn: async () => {
            const res = await axiosSecure.get('/api/users');
            return res.data;
        },
    });

    // Helper to perform patch actions with confirmation
    const handleAction = async (email, action) => {
        const actionMap = {
            block: {
                url: `/api/users/block/${email}`,
                confirmText: 'Block this user?',
                successMsg: 'User has been blocked.'
            },
            unblock: {
                url: `/api/users/unblock/${email}`,
                confirmText: 'Unblock this user?',
                successMsg: 'User has been unblocked.'
            },
            makeVolunteer: {
                url: `/api/users/make-volunteer/${email}`,
                confirmText: 'Make this user a volunteer?',
                successMsg: 'User is now a volunteer.'
            },
            makeAdmin: {
                url: `/api/users/make-admin/${email}`,
                confirmText: 'Make this user an admin?',
                successMsg: 'User is now an admin.'
            },
        };

        const { url, confirmText, successMsg } = actionMap[action];
        const result = await Swal.fire({
            title: confirmText,
            icon: 'question',
            showCancelButton: true,
            confirmButtonText: 'Yes',
        });

        if (result.isConfirmed) {
            try {
                const res = await axiosSecure.patch(url);
                if (res.data.modifiedCount > 0) {
                    Swal.fire('Success', successMsg, 'success');
                    refetch();
                } else {
                    Swal.fire('Notice', 'No changes were made.', 'info');
                }
            } catch (err) {
                console.log(err)
                Swal.fire('Error', 'Operation failed.', 'error');
            }
        }
    };

    if (isLoading) return <div className="p-6">Loading users...</div>;

    return (
        <div className="max-w-6xl mx-auto px-4 py-8">
            <h2 className="text-2xl font-semibold mb-6 text-primary">All Users</h2>
            {users.length === 0 ? (
                <p className="text-center">No users found.</p>
            ) : (
                <div className="overflow-x-auto">
                    <table className="table table-zebra w-full">
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>Avatar</th>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Role</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.map((u, idx) => (
                                <tr key={u.email}>
                                    <td>{idx + 1}</td>
                                    <td>
                                        <img
                                            src={u.avatar || '/avatar.png'}
                                            alt="avatar"
                                            className="w-10 h-10 rounded-full"
                                        />
                                    </td>
                                    <td>{u.name || '—'}</td>
                                    <td>{u.email}</td>
                                    <td className="capitalize">{u.role}</td>
                                    <td className="capitalize">
                                        <span
                                            className={`badge badge-${u.status === 'active' ? 'success' : 'error'
                                                }`}
                                        >
                                            {u.status}
                                        </span>
                                    </td>
                                    <td className="flex flex-wrap gap-2">
                                        {u.status === 'active' ? (
                                            <button
                                                className="btn btn-sm btn-warning"
                                                onClick={() => handleAction(u.email, 'block')}
                                            >
                                                Block
                                            </button>
                                        ) : (
                                            <button
                                                className="btn btn-sm btn-success"
                                                onClick={() => handleAction(u.email, 'unblock')}
                                            >
                                                Unblock
                                            </button>
                                        )}
                                        {u.role === 'donor' && (
                                            <>
                                                <button
                                                    className="btn btn-sm btn-info"
                                                    onClick={() => handleAction(u.email, 'makeVolunteer')}
                                                >
                                                    Make Volunteer
                                                </button>
                                                <button
                                                    className="btn btn-sm btn-primary"
                                                    onClick={() => handleAction(u.email, 'makeAdmin')}
                                                >
                                                    Make Admin
                                                </button>
                                            </>
                                        )}
                                        {u.role === 'volunteer' && (
                                            <button
                                                className="btn btn-sm btn-primary"
                                                onClick={() => handleAction(u.email, 'makeAdmin')}
                                            >
                                                Make Admin
                                            </button>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default AllUsers;
