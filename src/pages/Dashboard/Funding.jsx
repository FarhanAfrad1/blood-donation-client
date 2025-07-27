// src/pages/Dashboard/Funding.jsx
import React from "react";
import { useQuery } from "@tanstack/react-query";
import useAxiosSecure from "../../Hooks/useAxiosSecure";
import Swal from "sweetalert2";

const Funding = () => {
    const axiosSecure = useAxiosSecure();

    // Fetch all fund records
    const { data: funds = [], isLoading, refetch } = useQuery({
        queryKey: ["funds"],
        enabled: !!axiosSecure,
        queryFn: async () => {
            const res = await axiosSecure.get("/funds");
            return res.data;
        },
    });

    // Prompt for donation amount and post to backend
    const handleGiveFund = async () => {
        const { value: amount } = await Swal.fire({
            title: "Enter fund amount",
            input: "number",
            inputAttributes: {
                min: 1,
                step: 1,
            },
            showCancelButton: true,
        });

        if (amount) {
            try {
                const res = await axiosSecure.post("/funds", { amount: parseFloat(amount) });
                if (res.data.insertedId) {
                    Swal.fire("Thank you!", "Your fund has been recorded.", "success");
                    refetch();
                }
            } catch (err) {
                console.log(err)
                Swal.fire("Error", "Payment failed. Please try again.", "error");
            }
        }
    };

    return (
        <div className="max-w-6xl mx-auto px-4 py-8">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-semibold text-primary">Funding</h2>
                <button className="btn btn-primary" onClick={handleGiveFund}>
                    Give Fund
                </button>
            </div>

            {isLoading ? (
                <p>Loading funds...</p>
            ) : funds.length === 0 ? (
                <p className="text-center">No funds have been made yet.</p>
            ) : (
                <div className="overflow-x-auto">
                    <table className="table table-zebra w-full">
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>Donor Email</th>
                                <th>Amount</th>
                                <th>Date</th>
                            </tr>
                        </thead>
                        <tbody>
                            {funds.map((fund, idx) => (
                                <tr key={fund._id}>
                                    <td>{idx + 1}</td>
                                    <td>{fund.userEmail}</td>
                                    <td>${fund.amount.toFixed(2)}</td>
                                    <td>{new Date(fund.date).toLocaleString()}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default Funding;
