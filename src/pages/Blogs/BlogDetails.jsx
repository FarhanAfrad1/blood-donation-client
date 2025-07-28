// src/pages/Blogs/BlogDetails.jsx
import React from "react";
import { useParams, Link } from "react-router";
import { useQuery } from "@tanstack/react-query";
import useAxiosPublic from "../../Hooks/useAxiosPublic";

const BlogDetails = () => {
    const { id } = useParams();
    const axiosPublic = useAxiosPublic();

    // const { data: blog = {}, isLoading, error } = useQuery({
    //     queryKey: ["blog", id],
    //     enabled: !!id,
    //     queryFn: async () => {
    //         const res = await axiosPublic.get(`/blogs/${id}`);
    //         return res.data;
    //     },
    // });

    // if (isLoading) return <div className="p-6 text-center">Loading...</div>;
    // if (error) return <div className="p-6 text-center text-red-500">Failed to load blog.</div>;

    return (
        <div className="max-w-3xl mx-auto px-4 py-8">
            <Link to="/blogs" className="btn btn-ghost mb-4">&larr; Back to Blogs</Link>
            <h1 className="text-3xl font-bold mb-4">{blog.title}</h1>
            {blog.thumbnail && (
                <img src={blog.thumbnail} alt={blog.title} className="w-full h-64 object-cover mb-6 rounded" />
            )}
            <div
                className="prose prose-lg"
                dangerouslySetInnerHTML={{ __html: blog.content }}
            />
        </div>
    );
};

export default BlogDetails;
