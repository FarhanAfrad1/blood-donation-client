// src/pages/Donations/DonationRequestDetails.jsx
import React, { useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import useAxiosSecure from "../../Hooks/useAxiosSecure";
import AuthContext from "../../Auth/AuthContext";
import Swal from "sweetalert2";

const DonationRequestDetails = () => {
    const { id } = useParams();
    const { user } = useContext(AuthContext);
    const axiosSecure = useAxiosSecure();
    const navigate = useNavigate();

    // Fetch one donation request
    const { data: req = {}, isLoading, refetch } = useQuery({
        queryKey: ["donation-request-details", id],
        enabled: !!id && !!axiosSecure,
        queryFn: async () => {
            const res = await axiosSecure.get(`/donation-requests/${id}`);
            return res.data;
        },
    });

    const handleDonate = async () => {
        if (!user) return navigate("/login");
        if (req.status !== "pending") {
            return Swal.fire("Unavailable", "This request is no longer pending.", "info");
        }

        const result = await Swal.fire({
            title: "Confirm Donation",
            html: `<p>Name: ${user.displayName || user.email}</p>
             <p>Email: ${user.email}</p>`,
            icon: "question",
            showCancelButton: true,
            confirmButtonText: "Confirm",
        });

        if (result.isConfirmed) {
            try {
                const res = await axiosSecure.patch(`/donations/${id}/status`, { status: "inprogress" });
                if (res.data.modifiedCount > 0) {
                    Swal.fire("Success", "Donation status updated to In Progress.", "success");
                    refetch();
                }
            } catch {
                Swal.fire("Error", "Failed to update status.", "error");
            }
        }
    };

    if (isLoading) return <div className="p-6">Loading...</div>;

    return (
        <div className="max-w-3xl mx-auto p-8 bg-base-100 rounded shadow">
            <h2 className="text-2xl font-semibold mb-4 text-primary">Request Details</h2>
            <div className="space-y-3">
                <p><strong>Patient Name:</strong> {req.patientName}</p>
                <p><strong>Location:</strong> {req.district}, {req.upazila}</p>
                <p><strong>Hospital:</strong> {req.hospitalName}</p>
                <p><strong>Address:</strong> {req.hospitalAddress}</p>
                <p><strong>Blood Group:</strong> {req.bloodGroup}</p>
                <p><strong>Date & Time:</strong> {new Date(req.donationDate).toLocaleString()}</p>
                <p><strong>Contact:</strong> {req.contactNumber}</p>
                {req.message && (
                    <p><strong>Message:</strong> {req.message}</p>
                )}
                <p>
                    <strong>Status:</strong>{" "}
                    <span className={`badge badge-${req.status === "pending" ? "info" : req.status === "inprogress" ? "warning" : "success"}`}>
                        {req.status}
                    </span>
                </p>
            </div>
            {req.status === "pending" && (
                <div className="mt-6 text-center">
                    <button className="btn btn-primary" onClick={handleDonate}>
                        Donate
                    </button>
                </div>
            )}
        </div>
    );
};

export default DonationRequestDetails;
