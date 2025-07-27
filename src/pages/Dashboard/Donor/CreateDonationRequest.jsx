// src/pages/Dashboard/CreateDonationRequest.jsx
import { useContext, useState } from "react";
import AuthContext from "../../../Auth/AuthContext";
import useAxiosSecure from "../../Hooks/useAxiosSecure";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";

const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

const CreateDonationRequest = () => {
    const { user } = useContext(AuthContext);
    const axiosSecure = useAxiosSecure();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        patientName: "",
        patientAge: "",
        bloodGroup: "",
        bags: 1,
        hospitalName: "",
        hospitalAddress: "",
        upazila: "",
        district: "",
        donationDate: "",
        contactNumber: "",
        message: "",
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Basic validation
        if (
            !formData.patientName ||
            !formData.bloodGroup ||
            !formData.hospitalName ||
            !formData.hospitalAddress ||
            !formData.donationDate ||
            !formData.upazila ||
            !formData.district ||
            !formData.contactNumber
        ) {
            return Swal.fire({
                icon: "error",
                title: "Missing Fields",
                text: "Please fill in all required fields.",
            });
        }

        const newRequest = {
            ...formData,
            status: "pending",
            requesterEmail: user?.email,
            createdAt: new Date(),
        };

        try {
            const res = await axiosSecure.post("/donation-requests", newRequest);
            if (res.data.insertedId) {
                Swal.fire({
                    icon: "success",
                    title: "Request Created",
                    text: "Your donation request has been submitted successfully.",
                });
                navigate("/dashboard/my-donation-requests");
            }
        } catch (err) {
            console.log(err)
            Swal.fire({
                icon: "error",
                title: "Submission Failed",
                text: "Something went wrong. Please try again.",
            });
        }
    };

    return (
        <div className="max-w-4xl mx-auto bg-base-100 p-8 rounded shadow">
            <h2 className="text-2xl font-semibold mb-6 text-primary">Create Blood Donation Request</h2>
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label className="label">Patient Name *</label>
                    <input
                        type="text"
                        name="patientName"
                        className="input input-bordered w-full"
                        value={formData.patientName}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div>
                    <label className="label">Patient Age</label>
                    <input
                        type="number"
                        name="patientAge"
                        className="input input-bordered w-full"
                        value={formData.patientAge}
                        onChange={handleChange}
                    />
                </div>
                <div>
                    <label className="label">Blood Group *</label>
                    <select
                        name="bloodGroup"
                        className="select select-bordered w-full"
                        value={formData.bloodGroup}
                        onChange={handleChange}
                        required
                    >
                        <option value="" disabled>
                            Select blood group
                        </option>
                        {bloodGroups.map((group) => (
                            <option key={group} value={group}>
                                {group}
                            </option>
                        ))}
                    </select>
                </div>
                <div>
                    <label className="label">Number of Bags</label>
                    <input
                        type="number"
                        name="bags"
                        className="input input-bordered w-full"
                        value={formData.bags}
                        onChange={handleChange}
                        min={1}
                    />
                </div>
                <div>
                    <label className="label">Hospital Name *</label>
                    <input
                        type="text"
                        name="hospitalName"
                        className="input input-bordered w-full"
                        value={formData.hospitalName}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div>
                    <label className="label">Hospital Address *</label>
                    <input
                        type="text"
                        name="hospitalAddress"
                        className="input input-bordered w-full"
                        value={formData.hospitalAddress}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div>
                    <label className="label">Upazila *</label>
                    <input
                        type="text"
                        name="upazila"
                        className="input input-bordered w-full"
                        value={formData.upazila}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div>
                    <label className="label">District *</label>
                    <input
                        type="text"
                        name="district"
                        className="input input-bordered w-full"
                        value={formData.district}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div>
                    <label className="label">Donation Date & Time *</label>
                    <input
                        type="datetime-local"
                        name="donationDate"
                        className="input input-bordered w-full"
                        value={formData.donationDate}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div>
                    <label className="label">Contact Number *</label>
                    <input
                        type="text"
                        name="contactNumber"
                        className="input input-bordered w-full"
                        value={formData.contactNumber}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div className="md:col-span-2">
                    <label className="label">Additional Message</label>
                    <textarea
                        name="message"
                        className="textarea textarea-bordered w-full"
                        rows="4"
                        value={formData.message}
                        onChange={handleChange}
                    ></textarea>
                </div>
                <div className="md:col-span-2 text-right">
                    <button type="submit" className="btn btn-primary">
                        Submit Request
                    </button>
                </div>
            </form>
        </div>
    );
};

export default CreateDonationRequest;
