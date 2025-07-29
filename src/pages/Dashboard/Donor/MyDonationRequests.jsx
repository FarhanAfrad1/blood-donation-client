// src/pages/Dashboard/MyDonationRequests.jsx
import { useContext, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import AuthContext from "../../../Auth/AuthContext";
import Swal from "sweetalert2";
import { Link } from "react-router";
import useAxiosSecure from "../../../Hooks/useAxiosSecure";

const MyDonationRequests = () => {
    const { user } = useContext(AuthContext);
    const axiosSecure = useAxiosSecure();

    const [filter, setFilter] = useState("all");
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 3;

    const {
        data: requests = [],
        isLoading,
        refetch,
    } = useQuery({
        queryKey: ["my-donation-requests", user?.email],
        enabled: !!user?.email && !!axiosSecure,
        queryFn: async () => {
            const res = await axiosSecure.get(`/api/donations?email=${user.email}`);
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
                const res = await axiosSecure.patch(`/api/donations/${id}/status`, { status: newStatus });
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
                const res = await axiosSecure.delete(`/api/donations/${id}`);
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

    const filteredRequests = filter === "all" ? requests : requests.filter(req => req.status === filter);
    const totalPages = Math.ceil(filteredRequests.length / itemsPerPage);
    const paginatedRequests = filteredRequests.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

    const handleFilterChange = (status) => {
        setFilter(status);
        setCurrentPage(1);
    };

    return (
        <div className="max-w-6xl mx-auto px-4 py-8">
            <h2 className="text-2xl font-semibold mb-6 text-primary">My Donation Requests</h2>

            {isLoading ? (
                <p>Loading...</p>
            ) : requests.length === 0 ? (
                <p className="text-center">You have no donation requests.</p>
            ) : (
                <>
                    <div className="flex gap-2 mb-4">
                        {['all', 'pending', 'inprogress', 'done', 'canceled'].map(status => (
                            <button
                                key={status}
                                className={`btn btn-sm ${filter === status ? 'btn-primary' : 'btn-outline'}`}
                                onClick={() => handleFilterChange(status)}
                            >
                                {status.charAt(0).toUpperCase() + status.slice(1)}
                            </button>
                        ))}
                    </div>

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
                                {paginatedRequests.map((req, idx) => (
                                    <tr key={req._id}>
                                        <td>{(currentPage - 1) * itemsPerPage + idx + 1}</td>
                                        <td>
                                            {req.recipientName} <br />
                                            <small>hospital:{" "}{req.hospitalName}</small>
                                        </td>
                                        <td>{req.bloodGroup}</td>
                                        <td>{new Date(req.donationDate).toLocaleDateString()}</td>
                                        <td>
                                            <span className={`badge badge-${req.status === "pending" ? "info" : req.status === "inprogress" ? "warning" : req.status === "done" ? "success" : "error"}`}>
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
                                            {req.status !== "pending" && (
                                                <span className="text-xs text-gray-400">Locked</span>
                                            )}
                                        </td>

                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {totalPages > 1 && (
                        <div className="mt-4 flex justify-center gap-2">
                            {[...Array(totalPages)].map((_, i) => (
                                <button
                                    key={i}
                                    className={`btn btn-sm ${currentPage === i + 1 ? 'btn-primary' : 'btn-outline'}`}
                                    onClick={() => setCurrentPage(i + 1)}
                                >
                                    {i + 1}
                                </button>
                            ))}
                        </div>
                    )}
                </>
            )}
        </div>
    );
};

export default MyDonationRequests;
