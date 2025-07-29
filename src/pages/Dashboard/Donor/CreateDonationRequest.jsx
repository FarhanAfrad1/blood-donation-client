// src/pages/Dashboard/CreateDonationRequest.jsx
import { useContext, useEffect, useState } from "react";
import AuthContext from "../../../Auth/AuthContext";
import Swal from "sweetalert2";
import { useNavigate } from "react-router";
import useAxiosSecure from "../../../Hooks/useAxiosSecure";
import { useQuery } from '@tanstack/react-query';

const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

const CreateDonationRequest = () => {
    const { user } = useContext(AuthContext);
    const axiosSecure = useAxiosSecure();
    const navigate = useNavigate();
    const [userStatus, setUserStatus] = useState("active");

    const [locationData, setLocationData] = useState({});
    const [districts, setDistricts] = useState([]);
    const [upazilas, setUpazilas] = useState([]);

    const { data: userProfile = {}, isLoading } = useQuery({
        queryKey: ["user-profile", user?.email],
        enabled: !!user?.email && !!axiosSecure,
        queryFn: async () => {
            const res = await axiosSecure.get(`/get-users?email=${user.email}`);
            return res.data;
        },
    });

    const [formData, setFormData] = useState({
        recipientName: "",
        district: "",
        upazila: "",
        hospitalName: "",
        hospitalAddress: "",
        bloodGroup: "",
        donationDate: "",
        donationTime: "",
        message: "",
    });

    // Load District & Upazila JSON
    useEffect(() => {
        fetch("/converted_district_upazila.json")
            .then(res => res.json())
            .then(data => {
                setLocationData(data);
                setDistricts(Object.keys(data));
            });
    }, []);

    useEffect(() => {
        if (formData.district) {
            setUpazilas(locationData[formData.district] || []);
            setFormData(prev => ({ ...prev, upazila: "" }));
        }
    }, [formData.district, locationData]);

    useEffect(() => {
        const fetchUserStatus = async () => {
            const res = await axiosSecure.get(`/get-users?email=${user.email}`);
            setUserStatus(res.data.status);
        };
        if (user?.email) fetchUserStatus();
    }, [user?.email, axiosSecure]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (userStatus !== "active") {
            return Swal.fire({
                icon: "error",
                title: "Access Denied",
                text: "Blocked users cannot create donation requests.",
            });
        }

        const {
            recipientName, district, upazila, hospitalName,
            hospitalAddress, bloodGroup, donationDate,
            donationTime, message
        } = formData;

        if (!recipientName || !district || !upazila || !hospitalName || !hospitalAddress || !bloodGroup || !donationDate || !donationTime || !message) {
            return Swal.fire({
                icon: "error",
                title: "Missing Fields",
                text: "Please fill in all required fields.",
            });
        }

        const newRequest = {
            requesterName: userProfile?.name,
            requesterEmail: user?.email,
            recipientName,
            district,
            upazila,
            hospitalName,
            hospitalAddress,
            bloodGroup,
            donationDate,
            donationTime,
            message,
            status: "pending",
            createdAt: new Date(),
        };

        try {
            const res = await axiosSecure.post("/api/donations", newRequest);
            if (res.data.insertedId) {
                Swal.fire({
                    icon: "success",
                    title: "Request Created",
                    text: "Your donation request has been submitted successfully.",
                });
                navigate("/dashboard/my-donation-requests");
            }
        } catch (err) {
            console.log(err);
            Swal.fire({
                icon: "error",
                title: "Submission Failed",
                text: "Something went wrong. Please try again.",
            });
        }
        if (isLoading) return <div className="p-6">Loading User...</div>;
    };

    return (
        <div className="max-w-4xl mx-auto bg-base-100 p-8 rounded shadow">
            <h2 className="text-2xl font-semibold mb-6 text-primary">Create Blood Donation Request</h2>
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label className="label">Requester Name</label>
                    <input type="text" value={userProfile?.name || ""} className="input input-bordered w-full" disabled />
                </div>
                <div>
                    <label className="label">Requester Email</label>
                    <input type="email" value={user?.email || ""} className="input input-bordered w-full" disabled />
                </div>
                <div>
                    <label className="label">Recipient Name *</label>
                    <input type="text" name="recipientName" className="input input-bordered w-full" value={formData.recipientName} onChange={handleChange} required />
                </div>
                <div>
                    <label className="label">Recipient District *</label>
                    <select name="district" className="select select-bordered w-full" value={formData.district} onChange={handleChange} required>
                        <option value="" disabled>Select District</option>
                        {districts.map((d) => (
                            <option key={d} value={d}>{d}</option>
                        ))}
                    </select>
                </div>
                <div>
                    <label className="label">Recipient Upazila *</label>
                    <select name="upazila" className="select select-bordered w-full" value={formData.upazila} onChange={handleChange} required>
                        <option value="" disabled>Select Upazila</option>
                        {upazilas.map((u) => (
                            <option key={u} value={u}>{u}</option>
                        ))}
                    </select>
                </div>
                <div>
                    <label className="label">Hospital Name *</label>
                    <input type="text" name="hospitalName" className="input input-bordered w-full" value={formData.hospitalName} onChange={handleChange} required />
                </div>
                <div>
                    <label className="label">Full Address *</label>
                    <input type="text" name="hospitalAddress" className="input input-bordered w-full" value={formData.hospitalAddress} onChange={handleChange} required />
                </div>
                <div>
                    <label className="label">Blood Group *</label>
                    <select name="bloodGroup" className="select select-bordered w-full" value={formData.bloodGroup} onChange={handleChange} required>
                        <option value="" disabled>Select Blood Group</option>
                        {bloodGroups.map((group) => (
                            <option key={group} value={group}>{group}</option>
                        ))}
                    </select>
                </div>
                <div>
                    <label className="label">Donation Date *</label>
                    <input type="date" name="donationDate" className="input input-bordered w-full" value={formData.donationDate} onChange={handleChange} required />
                </div>
                <div>
                    <label className="label">Donation Time *</label>
                    <input type="time" name="donationTime" className="input input-bordered w-full" value={formData.donationTime} onChange={handleChange} required />
                </div>
                <div className="md:col-span-2">
                    <label className="label">Request Message *</label>
                    <textarea name="message" className="textarea textarea-bordered w-full" rows="4" value={formData.message} onChange={handleChange} required></textarea>
                </div>
                <div className="md:col-span-2 text-right">
                    <button type="submit" className="btn btn-primary">Submit Request</button>
                </div>
            </form>
        </div>
    );
};

export default CreateDonationRequest;
