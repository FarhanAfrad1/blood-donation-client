// src/pages/Dashboard/Admin/AllDonations.jsx
import React from "react";
import { useQuery } from "@tanstack/react-query";
import useAxiosSecure from "../../../Hooks/useAxiosSecure";
import Swal from "sweetalert2";
import { Link } from "react-router-dom";

const AllDonations = () => {
    const axiosSecure = useAxiosSecure();

    // Fetch all donation requests
    const {
        data: requests = [],
        isLoading,
        refetch,
    } = useQuery({
        queryKey: ["all-donations"],
        enabled: !!axiosSecure,
        queryFn: async () => {
            const res = await axiosSecure.get("/all-donations");
            return res.data;
        },
    });

    // Update status helper
    const handleStatusChange = async (id, newStatus) => {
        const result = await Swal.fire({
            title: `Mark as ${newStatus}?`,
            icon: "question",
            showCancelButton: true,
            confirmButtonText: "Yes",
        });
        if (result.isConfirmed) {
            try {
                const res = await axiosSecure.patch(`/donations/${id}/status`, { status: newStatus });
                if (res.data.modifiedCount > 0) {
                    Swal.fire("Updated", `Status changed to "${newStatus}".`, "success");
                    refetch();
                }
            } catch (err) {
                console.log(err)
                Swal.fire("Error", "Could not update status.", "error");
            }
        }
    };

    // Delete request helper
    const handleDelete = async (id) => {
        const result = await Swal.fire({
            title: "Are you sure?",
            text: "This will permanently delete the request.",
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Delete",
        });
        if (result.isConfirmed) {
            try {
                const res = await axiosSecure.delete(`/donations/${id}`);
                if (res.data.deletedCount > 0) {
                    Swal.fire("Deleted", "The donation request has been deleted.", "success");
                    refetch();
                }
            } catch (err) {
                console.log(err)
                Swal.fire("Error", "Could not delete request.", "error");
            }
        }
    };

    if (isLoading) return <div className="p-6">Loading donation requests...</div>;

    return (
        <div className="max-w-6xl mx-auto px-4 py-8">
            <h2 className="text-2xl font-semibold mb-6 text-primary">All Donation Requests</h2>
            {requests.length === 0 ? (
                <p className="text-center">No donation requests found.</p>
            ) : (
                <div className="overflow-x-auto">
                    <table className="table table-zebra w-full">
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>Requester</th>
                                <th>Recipient</th>
                                <th>Location</th>
                                <th>Date & Time</th>
                                <th>Blood</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {requests.map((req, idx) => (
                                <tr key={req._id}>
                                    <td>{idx + 1}</td>
                                    <td>
                                        {req.requesterName}
                                        <br />
                                        <small>({req.requesterEmail})</small>
                                    </td>
                                    <td>{req.patientName}</td>
                                    <td>
                                        {req.district}, {req.upazila}
                                    </td>
                                    <td>{new Date(req.donationDate).toLocaleString()}</td>
                                    <td>{req.bloodGroup}</td>
                                    <td>
                                        <span
                                            className={`badge badge-${req.status === "pending"
                                                    ? "info"
                                                    : req.status === "inprogress"
                                                        ? "warning"
                                                        : "success"
                                                }`}
                                        >
                                            {req.status}
                                        </span>
                                    </td>
                                    <td className="flex flex-wrap gap-2">
                                        {/* Status buttons */}
                                        {req.status === "pending" && (
                                            <button
                                                className="btn btn-xs btn-primary"
                                                onClick={() => handleStatusChange(req._id, "inprogress")}
                                            >
                                                Start
                                            </button>
                                        )}
                                        {req.status === "inprogress" && (
                                            <>
                                                <button
                                                    className="btn btn-xs btn-success"
                                                    onClick={() => handleStatusChange(req._id, "done")}
                                                >
                                                    Done
                                                </button>
                                                <button
                                                    className="btn btn-xs btn-error"
                                                    onClick={() => handleStatusChange(req._id, "canceled")}
                                                >
                                                    Cancel
                                                </button>
                                            </>
                                        )}
                                        {/* Edit link (always allowed) */}
                                        <Link
                                            to={`/dashboard/edit-request/${req._id}`}
                                            className="btn btn-xs btn-warning"
                                        >
                                            Edit
                                        </Link>
                                        {/* Delete */}
                                        <button
                                            className="btn btn-xs btn-error"
                                            onClick={() => handleDelete(req._id)}
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default AllDonations;
