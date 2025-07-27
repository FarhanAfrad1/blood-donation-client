// src/pages/Dashboard/MyDonationRequests.jsx
import { useContext } from "react";
import { useQuery } from "@tanstack/react-query";
import useAxiosSecure from "../../Hooks/useAxiosSecure";
import AuthContext from "../../../Auth/AuthContext";
import Swal from "sweetalert2";
import { Link } from "react-router-dom";

const MyDonationRequests = () => {
    const { user } = useContext(AuthContext);
    const axiosSecure = useAxiosSecure();

    const {
        data: requests = [],
        isLoading,
        refetch,
    } = useQuery({
        queryKey: ["my-donation-requests", user?.email],
        enabled: !!user?.email && !!axiosSecure,
        queryFn: async () => {
            const res = await axiosSecure.get(`/donation-requests?email=${user.email}`);
            return res.data;
        },
    });

    const handleDelete = async (id) => {
        const result = await Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this request!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Yes, delete it!",
        });

        if (result.isConfirmed) {
            try {
                const res = await axiosSecure.delete(`/donation-requests/${id}`);
                if (res.data.deletedCount > 0) {
                    refetch();
                    Swal.fire("Deleted!", "Your donation request has been removed.", "success");
                }
            } catch (error) {
                console.log(error)
                Swal.fire("Error!", "Something went wrong.", "error");
            }
        }
    };

    return (
        <div className="max-w-6xl mx-auto px-4 py-8">
            <h2 className="text-2xl font-semibold mb-6 text-primary">My Donation Requests</h2>

            {isLoading ? (
                <p>Loading...</p>
            ) : requests.length === 0 ? (
                <p className="text-center">You have no donation requests.</p>
            ) : (
                <div className="overflow-x-auto">
                    <table className="table table-zebra w-full">
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>Patient</th>
                                <th>Blood</th>
                                <th>Date</th>
                                <th>Status</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {requests.map((req, idx) => (
                                <tr key={req._id}>
                                    <td>{idx + 1}</td>
                                    <td>
                                        {req.patientName} <br />
                                        <small>{req.hospitalName}</small>
                                    </td>
                                    <td>{req.bloodGroup}</td>
                                    <td>{new Date(req.donationDate).toLocaleString()}</td>
                                    <td>
                                        <span className={`badge badge-${req.status === "pending" ? "info" : "success"}`}>
                                            {req.status}
                                        </span>
                                    </td>
                                    <td className="flex gap-2">
                                        {req.status === "pending" && (
                                            <>
                                                <Link to={`/dashboard/edit-request/${req._id}`} className="btn btn-sm btn-warning">
                                                    Edit
                                                </Link>
                                                <button
                                                    className="btn btn-sm btn-error"
                                                    onClick={() => handleDelete(req._id)}
                                                >
                                                    Delete
                                                </button>
                                            </>
                                        )}
                                        {req.status !== "pending" && (
                                            <span className="text-xs text-gray-400">Locked</span>
                                        )}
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

export default MyDonationRequests;
