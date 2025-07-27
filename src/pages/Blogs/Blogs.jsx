// src/pages/Blogs/Blogs.jsx
import React from "react";
import { useQuery } from "@tanstack/react-query";
import useAxiosPublic from "../../Hooks/useAxiosPublic";
import { Link } from "react-router-dom";

const Blogs = () => {
    const axiosPublic = useAxiosPublic();

    const { data: blogs = [], isLoading, error } = useQuery({
        queryKey: ["blogs"],
        queryFn: async () => {
            const res = await axiosPublic.get("/blogs");
            return res.data;
        },
    });

    if (isLoading) return <div className="p-6 text-center">Loading blogs...</div>;
    if (error) return <div className="p-6 text-center text-red-500">Failed to load blogs.</div>;

    return (
        <div className="max-w-6xl mx-auto px-4 py-8 space-y-6">
            <h2 className="text-2xl font-semibold text-primary">Latest Blogs</h2>
            {blogs.length === 0 ? (
                <p className="text-center">No blogs published yet.</p>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {blogs.map((b) => (
                        <div key={b._id} className="card bg-base-100 shadow-lg rounded-lg overflow-hidden">
                            {b.thumbnail && (
                                <img src={b.thumbnail} alt={b.title} className="w-full h-48 object-cover" />
                            )}
                            <div className="p-4">
                                <h3 className="text-xl font-bold mb-2">{b.title}</h3>
                                <p className="text-gray-600 mb-4">
                                    {b.content.substring(0, 100)}...
                                </p>
                                <Link to={`/blog/${b._id}`} className="btn btn-sm btn-primary">
                                    Read More
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Blogs;
