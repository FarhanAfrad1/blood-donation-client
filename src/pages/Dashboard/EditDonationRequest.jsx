// src/pages/Dashboard/EditDonationRequest.jsx
import { useParams, useNavigate } from "react-router-dom";
import { useContext, useEffect, useState } from "react";
import useAxiosSecure from "../../Hooks/useAxiosSecure";
import { useQuery } from "@tanstack/react-query";
import Swal from "sweetalert2";
import AuthContext from "../../Auth/AuthContext";

const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

const EditDonationRequest = () => {
    const { id } = useParams();
    const { user } = useContext(AuthContext);
    const axiosSecure = useAxiosSecure();
    const navigate = useNavigate();
    const [formState, setFormState] = useState(null);

    // Fetch existing donation request
    const { data: requestData = {}, isLoading } = useQuery({
        queryKey: ["donation-request", id],
        enabled: !!id,
        queryFn: async () => {
            const res = await axiosSecure.get(`/donation-requests/${id}`);
            return res.data;
        },
    });

    useEffect(() => {
        if (requestData && requestData._id) {
            setFormState({ ...requestData });
        }
    }, [requestData]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormState((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (formState.status !== "pending") {
            return Swal.fire({
                icon: "warning",
                title: "Not Editable",
                text: "Only pending requests can be edited.",
            });
        }

        try {
            const res = await axiosSecure.put(`/donation-requests/${id}`, formState);
            if (res.data.modifiedCount > 0) {
                Swal.fire("Updated!", "Your request has been updated.", "success");
                navigate("/dashboard/my-donation-requests");
            } else {
                Swal.fire("No Changes", "No data was changed.", "info");
            }
        } catch (err) {
            console.log(err)
            Swal.fire("Error", "Something went wrong.", "error");
        }
    };

    if (isLoading || !formState) return <div className="p-6">Loading...</div>;

    return (
        <div className="max-w-4xl mx-auto bg-base-100 p-8 rounded shadow">
            <h2 className="text-2xl font-semibold mb-6 text-primary">Edit Donation Request</h2>
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label className="label">Patient Name *</label>
                    <input
                        type="text"
                        name="patientName"
                        className="input input-bordered w-full"
                        value={formState.patientName}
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
                        value={formState.patientAge}
                        onChange={handleChange}
                    />
                </div>
                <div>
                    <label className="label">Blood Group *</label>
                    <select
                        name="bloodGroup"
                        className="select select-bordered w-full"
                        value={formState.bloodGroup}
                        onChange={handleChange}
                        required
                    >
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
                        value={formState.bags}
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
                        value={formState.hospitalName}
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
                        value={formState.hospitalAddress}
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
                        value={formState.upazila}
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
                        value={formState.district}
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
                        value={formState.donationDate}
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
                        value={formState.contactNumber}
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
                        value={formState.message}
                        onChange={handleChange}
                    ></textarea>
                </div>
                <div className="md:col-span-2 text-right">
                    <button type="submit" className="btn btn-primary">
                        Update Request
                    </button>
                </div>
            </form>
        </div>
    );
};

export default EditDonationRequest;
