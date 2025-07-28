import React, { useContext, useEffect, useState } from "react";
import { useNavigate, Link } from "react-router";
import AuthContext from "../../Auth/AuthContext";
import Swal from "sweetalert2";
import useAxiosPublic from "../../Hooks/UseAxiosPublic";

const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

const Signup = () => {
    const { userRegistration } = useContext(AuthContext);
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
    const [locationData, setLocationData] = useState({});
    const [districts, setDistricts] = useState([]);
    const [upazilas, setUpazilas] = useState([]);

    useEffect(() => {
        fetch("/converted_district_upazila.json")
            .then(res => res.json())
            .then(data => {
                setLocationData(data);
                setDistricts(Object.keys(data));
            });
    }, []);

    useEffect(() => {
        if (form.district) {
            setUpazilas(locationData[form.district] || []);
            setForm(prev => ({ ...prev, upazila: "" }));
        }
    }, [form.district, locationData]);

    const handleChange = e => {
        const { name, value } = e.target;
        setForm(prev => ({ ...prev, [name]: value }));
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
                setForm(prev => ({ ...prev, avatar: result.data.url }));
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
            !name || !email || !password || !confirmPassword || !bloodGroup || !district || !upazila
        ) {
            return Swal.fire("Missing Fields", "Please fill in all fields.", "error");
        }
        if (password !== confirmPassword) {
            return Swal.fire("Password Mismatch", "Passwords must match.", "error");
        }

        try {
            await userRegistration(email, password);
            const userData = {
                name,
                email,
                avatar,
                bloodGroup,
                district,
                upazila,
            };
            const res = await axiosPublic.post("/api/register", userData);
            if (res.data.insertedId || res.data.acknowledged) {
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
                    <input type="text" name="name" placeholder="Full Name" value={form.name} onChange={handleChange} className="input input-bordered w-full" required />
                    <input type="email" name="email" placeholder="Email" value={form.email} onChange={handleChange} className="input input-bordered w-full" required />
                    <input type="password" name="password" placeholder="Password" value={form.password} onChange={handleChange} className="input input-bordered w-full" required />
                    <input type="password" name="confirmPassword" placeholder="Confirm Password" value={form.confirmPassword} onChange={handleChange} className="input input-bordered w-full" required />
                    <input type="file" accept="image/*" onChange={handleImageUpload} className="file-input file-input-bordered w-full" />
                    {uploading && <p className="text-sm text-gray-500">Uploading...</p>}
                    {form.avatar && <img src={form.avatar} alt="avatar" className="w-20 h-20 rounded-full object-cover mt-2" />}

                    <select name="bloodGroup" value={form.bloodGroup} onChange={handleChange} className="select select-bordered w-full" required>
                        <option value="" disabled>Select Blood Group</option>
                        {bloodGroups.map(bg => <option key={bg} value={bg}>{bg}</option>)}
                    </select>

                    <div className="grid grid-cols-2 gap-4">
                        <select name="district" value={form.district} onChange={handleChange} className="select select-bordered w-full" required>
                            <option value="" disabled>Select District</option>
                            {districts.map(d => <option key={d} value={d}>{d}</option>)}
                        </select>

                        <select name="upazila" value={form.upazila} onChange={handleChange} className="select select-bordered w-full" required disabled={!form.district}>
                            <option value="" disabled>{form.district ? "Select Upazila" : "Choose District First"}</option>
                            {upazilas.map(u => <option key={u} value={u}>{u}</option>)}
                        </select>
                    </div>

                    <button type="submit" className="btn btn-primary w-full">Sign Up</button>
                </form>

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
