import React, { useState, useContext } from 'react';
import { useQuery } from '@tanstack/react-query';
import useAxiosSecure from '../../../Hooks/useAxiosSecure';
import Swal from 'sweetalert2';
import { Link } from 'react-router';
import AuthContext from '../../../Auth/AuthContext';
import useUserRole from '../../../Hooks/useUserRole';

const ContentManagement = () => {
    const axiosSecure = useAxiosSecure();
    const { user } = useContext(AuthContext);
    const { role } = useUserRole();
    const [filter, setFilter] = useState('all');

    const { data: blogs = [], isLoading, refetch } = useQuery({
        queryKey: ['all-blogs'],
        enabled: !!axiosSecure,
        queryFn: async () => {
            const res = await axiosSecure.get('/api/blogs/admin');
            return res.data;
        },
    });

    const confirmAction = async ({ id, action }) => {
        const titles = {
            publish: 'Publish this blog?',
            unpublish: 'Unpublish this blog?',
            delete: 'Delete this blog?',
        };
        const successMsgs = {
            publish: 'Blog published.',
            unpublish: 'Blog unpublished.',
            delete: 'Blog deleted.',
        };

        const result = await Swal.fire({
            title: titles[action],
            icon: 'question',
            showCancelButton: true,
            confirmButtonText: 'Yes',
        });
        if (!result.isConfirmed) return;

        try {
            let res;
            if (action === 'publish')
                res = await axiosSecure.patch(`/api/blogs/${id}/publish`);
            else if (action === 'unpublish')
                res = await axiosSecure.patch(`/api/blogs/${id}/unpublish`);
            else
                res = await axiosSecure.delete(`/api/blogs/${id}`);

            if (res.data.modifiedCount || res.data.deletedCount) {
                Swal.fire('Success', successMsgs[action], 'success');
                refetch();
            } else {
                Swal.fire('Notice', 'No changes were made.', 'info');
            }
        } catch (err) {
            Swal.fire('Error', 'Operation failed.', 'error');
        }
    };

    const displayed = blogs.filter(blog =>
        filter === 'all' ? true : blog.status === filter
    );

    if (isLoading) return <div className="p-6">Loading blogs...</div>;

    return (
        <div className="max-w-6xl mx-auto px-4 py-8">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-semibold text-primary">Content Management</h2>
                <Link to="/dashboard/content-management/add-blog" className="btn btn-primary">
                    Add Blog
                </Link>
            </div>

            <div className="flex gap-4 mb-4">
                <select
                    className="select select-bordered"
                    value={filter}
                    onChange={e => setFilter(e.target.value)}
                >
                    <option value="all">All</option>
                    <option value="draft">Draft</option>
                    <option value="published">Published</option>
                </select>
            </div>

            {displayed.length === 0 ? (
                <p className="text-center">No blogs found.</p>
            ) : (
                <div className="overflow-x-auto">
                    <table className="table table-zebra w-full">
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>Title</th>
                                <th>Status</th>
                                {role === 'admin' && <th>Actions</th>}
                            </tr>
                        </thead>
                        <tbody>
                            {displayed.map((b, idx) => (
                                <tr key={b._id}>
                                    <td>{idx + 1}</td>
                                    <td>{b.title}</td>
                                    <td className="capitalize">
                                        <span
                                            className={`badge badge-${b.status === 'published' ? 'success' : 'warning'}`}
                                        >
                                            {b.status}
                                        </span>
                                    </td>
                                    {role === 'admin' && (
                                        <td className="flex flex-wrap gap-2">
                                            {b.status === 'draft' ? (
                                                <button
                                                    className="btn btn-sm btn-success"
                                                    onClick={() => confirmAction({ id: b._id, action: 'publish' })}
                                                >
                                                    Publish
                                                </button>
                                            ) : (
                                                <button
                                                    className="btn btn-sm btn-warning"
                                                    onClick={() => confirmAction({ id: b._id, action: 'unpublish' })}
                                                >
                                                    Unpublish
                                                </button>
                                            )}
                                            <button
                                                className="btn btn-sm btn-error"
                                                onClick={() => confirmAction({ id: b._id, action: 'delete' })}
                                            >
                                                Delete
                                            </button>
                                        </td>
                                    )}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default ContentManagement;
