// src/pages/Donations/DonationRequests.jsx
import React from 'react';
import { useQuery } from '@tanstack/react-query';
import useAxiosPublic from '../../Hooks/useAxiosPublic';
import { Link } from 'react-router-dom';

const DonationRequests = () => {
    const axiosPublic = useAxiosPublic();

    // Fetch all pending donation requests (public)
    const { data: requests = [], isLoading, error } = useQuery({
        queryKey: ['public-donations'],
        queryFn: async () => {
            const res = await axiosPublic.get('/donation-requests/public');
            return res.data;
        }
    });

    if (isLoading) {
        return <div className="p-6 text-center">Loading donation requests...</div>;
    }
    if (error) {
        return <div className="p-6 text-center text-red-500">Failed to load requests.</div>;
    }

    return (
        <div className="max-w-6xl mx-auto px-4 py-8 space-y-6">
            <h2 className="text-2xl font-semibold text-primary">Pending Donation Requests</h2>
            {requests.length === 0 ? (
                <p className="text-center">No pending requests at the moment.</p>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {requests.map(request => (
                        <div key={request._id} className="card bg-base-100 shadow-lg p-6 border rounded-lg">
                            <h3 className="text-xl font-bold mb-2">{request.patientName}</h3>
                            <p><strong>Location:</strong> {request.district}, {request.upazila}</p>
                            <p><strong>Blood Group:</strong> {request.bloodGroup}</p>
                            <p><strong>When:</strong> {new Date(request.donationDate).toLocaleString()}</p>
                            <Link
                                to={`/donation-request/${request._id}`}
                                className="btn btn-sm btn-primary mt-4"
                            >
                                View Details
                            </Link>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default DonationRequests;
