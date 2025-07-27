// src/pages/Signup/Signup.jsx
import React, { useContext, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import AuthContext from "../../Auth/AuthContext";
import useAxiosPublic from "../../Hooks/useAxiosPublic";
import Swal from "sweetalert2";

const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];
const districts = ["Dhaka", "Chattogram", "Rajshahi"];
const upazilas = {
    Dhaka: ["Dhanmondi", "Gulshan", "Mirpur"],
    Chattogram: ["Pahartali", "Kotwali", "Double Mooring"],
    Rajshahi: ["Bagmara", "Paba", "Tanore"],
};

const Signup = () => {
    const { userRegistration, registrationWithGoogleMama } = useContext(AuthContext);
    const axiosPublic = useAxiosPublic();
    const navigate = useNavigate();

    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
        avatar: "",
        bloodGroup: "",
        district: "",
        upazila: "",
    });
    const [uploading, setUploading] = useState(false);

    const handleChange = e => {
        const { name, value } = e.target;
        setForm(f => ({ ...f, [name]: value }));
    };

    const handleImageUpload = async e => {
        const file = e.target.files[0];
        if (!file) return;
        setUploading(true);
        const data = new FormData();
        data.append("image", file);
        try {
            const res = await fetch(
                `https://api.imgbb.com/1/upload?key=${import.meta.env.VITE_IMAGEBB_KEY}`,
                { method: "POST", body: data }
            );
            const result = await res.json();
            if (result.success) {
                setForm(f => ({ ...f, avatar: result.data.url }));
                Swal.fire("Uploaded!", "Avatar uploaded successfully.", "success");
            }
        } catch {
            Swal.fire("Upload Failed", "Could not upload avatar.", "error");
        } finally {
            setUploading(false);
        }
    };

    const handleSubmit = async e => {
        e.preventDefault();
        const {
            name,
            email,
            password,
            confirmPassword,
            avatar,
            bloodGroup,
            district,
            upazila,
        } = form;

        if (
            !name ||
            !email ||
            !password ||
            !confirmPassword ||
            !avatar ||
            !bloodGroup ||
            !district ||
            !upazila
        ) {
            return Swal.fire("Missing Fields", "Please fill in all fields.", "error");
        }
        if (password !== confirmPassword) {
            return Swal.fire("Password Mismatch", "Passwords must match.", "error");
        }

        try {
            // Firebase signup
            await userRegistration(email, password);

            // Save user to backend
            const userData = {
                name,
                email,
                avatar,
                bloodGroup,
                district,
                upazila,
            };
            const res = await axiosPublic.post("/api/register", userData);
            if (res.data.insertedId) {
                Swal.fire("Success", "Account created! Please log in.", "success");
                navigate("/login");
            }
        } catch (err) {
            Swal.fire("Registration Failed", err.message, "error");
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-base-200">
            <div className="w-full max-w-lg bg-base-100 p-8 rounded shadow">
                <h2 className="text-2xl font-bold mb-6 text-center">Sign Up</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="label">Full Name</label>
                        <input
                            type="text"
                            name="name"
                            value={form.name}
                            onChange={handleChange}
                            required
                            className="input input-bordered w-full"
                        />
                    </div>
                    <div>
                        <label className="label">Email</label>
                        <input
                            type="email"
                            name="email"
                            value={form.email}
                            onChange={handleChange}
                            required
                            className="input input-bordered w-full"
                        />
                    </div>
                    <div>
                        <label className="label">Password</label>
                        <input
                            type="password"
                            name="password"
                            value={form.password}
                            onChange={handleChange}
                            required
                            className="input input-bordered w-full"
                        />
                    </div>
                    <div>
                        <label className="label">Confirm Password</label>
                        <input
                            type="password"
                            name="confirmPassword"
                            value={form.confirmPassword}
                            onChange={handleChange}
                            required
                            className="input input-bordered w-full"
                        />
                    </div>
                    <div>
                        <label className="label">Avatar</label>
                        <input
                            type="file"
                            accept="image/*"
                            onChange={handleImageUpload}
                            className="file-input file-input-bordered w-full"
                        />
                        {uploading && <p className="text-sm text-gray-500 mt-1">Uploading...</p>}
                        {form.avatar && (
                            <img
                                src={form.avatar}
                                alt="avatar preview"
                                className="mt-2 w-20 h-20 rounded-full object-cover"
                            />
                        )}
                    </div>
                    <div>
                        <label className="label">Blood Group</label>
                        <select
                            name="bloodGroup"
                            value={form.bloodGroup}
                            onChange={handleChange}
                            className="select select-bordered w-full"
                            required
                        >
                            <option value="" disabled>
                                Select a group
                            </option>
                            {bloodGroups.map(bg => (
                                <option key={bg} value={bg}>
                                    {bg}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="label">District</label>
                            <select
                                name="district"
                                value={form.district}
                                onChange={handleChange}
                                className="select select-bordered w-full"
                                required
                            >
                                <option value="" disabled>
                                    Select district
                                </option>
                                {districts.map(d => (
                                    <option key={d} value={d}>
                                        {d}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="label">Upazila</label>
                            <select
                                name="upazila"
                                value={form.upazila}
                                onChange={handleChange}
                                className="select select-bordered w-full"
                                required
                            >
                                <option value="" disabled>
                                    Select upazila
                                </option>
                                {(upazilas[form.district] || []).map(u => (
                                    <option key={u} value={u}>
                                        {u}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>
                    <button type="submit" className="btn btn-primary w-full">
                        Sign Up
                    </button>
                </form>
                <div className="divider">OR</div>
                <button
                    onClick={async () => {
                        try {
                            await registrationWithGoogleMama();
                            Swal.fire("Welcome!", "Logged in with Google.", "success");
                            navigate("/dashboard");
                        } catch (err) {
                            Swal.fire("Google Signup Failed", err.message, "error");
                        }
                    }}
                    className="btn btn-outline w-full"
                >
                    Continue with Google
                </button>
                <p className="text-center mt-4">
                    Already have an account?{" "}
                    <Link to="/login" className="text-primary font-semibold">
                        Log in
                    </Link>
                </p>
            </div>
        </div>
    );
};

export default Signup;
