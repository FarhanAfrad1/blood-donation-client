// src/pages/Dashboard/Admin/AddBlog.jsx
import React, { useRef, useState } from 'react';
import { useNavigate } from 'react-router';
import useAxiosSecure from '../../../Hooks/useAxiosSecure';
import Swal from 'sweetalert2';
import JoditEditor from 'jodit-react';

const AddBlog = () => {
    const axiosSecure = useAxiosSecure();
    const navigate = useNavigate();
    const editor = useRef(null);

    const [form, setForm] = useState({
        title: '',
        thumbnail: '',
        content: ''
    });
    const [uploading, setUploading] = useState(false);

    // Upload thumbnail to ImageBB
    const handleImageChange = async (e) => {
        const image = e.target.files[0];
        if (!image) return;
        setUploading(true);
        const imgData = new FormData();
        imgData.append('image', image);
        try {
            const res = await fetch(
                `https://api.imgbb.com/1/upload?key=${import.meta.env.VITE_IMAGEBB_KEY}`,
                { method: 'POST', body: imgData }
            );
            const data = await res.json();
            if (data.success) {
                setForm((p) => ({ ...p, thumbnail: data.data.url }));
                Swal.fire('Uploaded!', 'Thumbnail uploaded successfully.', 'success');
            } else {
                throw new Error();
            }
        } catch {
            Swal.fire('Error', 'Thumbnail upload failed.', 'error');
        } finally {
            setUploading(false);
        }
    };

    // Create blog
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!form.title || !form.thumbnail || !form.content) {
            return Swal.fire('Missing Fields', 'Please fill all fields.', 'error');
        }
        try {
            const res = await axiosSecure.post('/api/blogs', form);
            if (res.data.insertedId) {
                Swal.fire('Created!', 'Blog created successfully.', 'success');
                navigate('/dashboard/content-management');
            }
        } catch {
            Swal.fire('Error', 'Failed to create blog.', 'error');
        }
    };

    return (
        <div className="max-w-3xl mx-auto bg-base-100 p-8 shadow rounded">
            <h2 className="text-2xl font-semibold mb-6 text-primary">Add Blog</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
                {/* Title */}
                <div>
                    <label className="label">Title *</label>
                    <input
                        type="text"
                        className="input input-bordered w-full"
                        value={form.title}
                        onChange={(e) => setForm({ ...form, title: e.target.value })}
                        required
                    />
                </div>

                {/* Thumbnail */}
                <div>
                    <label className="label">Thumbnail *</label>
                    <input
                        type="file"
                        accept="image/*"
                        className="file-input file-input-bordered w-full"
                        onChange={handleImageChange}
                        required
                    />
                    {uploading && <p className="text-sm text-gray-500 mt-2">Uploading...</p>}
                    {form.thumbnail && (
                        <img
                            src={form.thumbnail}
                            alt="Thumbnail preview"
                            className="mt-4 w-32 h-32 object-cover rounded"
                        />
                    )}
                </div>

                {/* Content */}
                <div>
                    <label className="label">Content *</label>
                    <JoditEditor
                        ref={editor}
                        value={form.content}
                        onBlur={(newContent) => setForm({ ...form, content: newContent })}
                    />
                </div>

                {/* Submit */}
                <button type="submit" className="btn btn-primary w-full">
                    Create Blog
                </button>
            </form>
        </div>
    );
};

export default AddBlog;
