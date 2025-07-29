// src/pages/Dashboard/Volunteer/VolunteerAllDonations.jsx
import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import useAxiosSecure from '../../../Hooks/useAxiosSecure';
import Swal from 'sweetalert2';

const VolunteerAllDonations = () => {
    const axiosSecure = useAxiosSecure();
    const [filter, setFilter] = useState("all");
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 3;

    const { data: requests = [], isLoading, refetch } = useQuery({
        queryKey: ['all-donations'],
        queryFn: async () => {
            const res = await axiosSecure.get("/api/all-donations");
            return res.data;
        },
    });

    const handleStatusChange = async (id, newStatus) => {
        try {
            const result = await Swal.fire({
                title: "Are you sure?",
                text: `Change status to "${newStatus}"?`,
                icon: "question",
                showCancelButton: true,
                confirmButtonText: "Yes",
            });

            if (result.isConfirmed) {
                const res = await axiosSecure.patch(`/api/donations/${id}/status`, { status: newStatus });
                if (res.data.modifiedCount > 0) {
                    refetch();
                    Swal.fire("Updated!", "Status updated successfully.", "success");
                }
            }
        } catch (error) {
            console.error(error);
            Swal.fire("Error", "Failed to update status", "error");
        }
    };

    const filteredRequests = filter === "all" ? requests : requests.filter(req => req.status === filter);
    const totalPages = Math.ceil(filteredRequests.length / itemsPerPage);
    const paginatedRequests = filteredRequests.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            <h2 className="text-2xl font-semibold mb-6 text-primary">All Blood Donation Requests</h2>

            <div className="flex gap-2 mb-4">
                {["all", "pending", "inprogress", "done", "canceled"].map(status => (
                    <button
                        key={status}
                        className={`btn btn-sm ${filter === status ? 'btn-primary' : 'btn-outline'}`}
                        onClick={() => {
                            setFilter(status);
                            setCurrentPage(1);
                        }}
                    >
                        {status.charAt(0).toUpperCase() + status.slice(1)}
                    </button>
                ))}
            </div>

            {isLoading ? (
                <p>Loading...</p>
            ) : (
                <>
                    <div className="overflow-x-auto">
                        <table className="table table-zebra w-full">
                            <thead>
                                <tr>
                                    <th>#</th>
                                    <th>Patient</th>
                                    <th>Blood Group</th>
                                    <th>District</th>
                                    <th>Upazila</th>
                                    <th>Date</th>
                                    <th>Status</th>
                                    <th>Update Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {paginatedRequests.map((req, idx) => (
                                    <tr key={req._id}>
                                        <td>{(currentPage - 1) * itemsPerPage + idx + 1}</td>
                                        <td>
                                            {req.recipientName} <br />
                                            <small>{req.hospitalName}</small>
                                        </td>
                                        <td>{req.bloodGroup}</td>
                                        <td>{req.district}</td>
                                        <td>{req.upazila}</td>
                                        <td>{new Date(req.donationDate).toLocaleDateString()}</td>
                                        <td>
                                            <span className={`badge badge-${req.status === "pending"
                                                ? "info"
                                                : req.status === "inprogress"
                                                    ? "warning"
                                                    : req.status === "done"
                                                        ? "success"
                                                        : "error"
                                                }`}>
                                                {req.status}
                                            </span>
                                        </td>
                                        <td>
                                            <select
                                                className="select select-bordered select-sm"
                                                value={req.status}
                                                onChange={(e) => handleStatusChange(req._id, e.target.value)}
                                            >
                                                {["pending", "inprogress", "done", "canceled"].map(status => (
                                                    <option key={status} value={status}>{status}</option>
                                                ))}
                                            </select>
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

export default VolunteerAllDonations;
