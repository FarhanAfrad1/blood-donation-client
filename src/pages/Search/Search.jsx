// src/pages/Search/Search.jsx
import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import useAxiosPublic from '../../Hooks/useAxiosPublic';
import Swal from 'sweetalert2';

// Sample data; replace with full lists as needed
const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];
const districts = ["Dhaka", "Chattogram", "Rajshahi"];
const upazilasData = {
    Dhaka: ["Dhanmondi", "Gulshan", "Mirpur"],
    Chattogram: ["Pahartali", "Chawkbazar", "Kotwali"],
    Rajshahi: ["Bagmara", "Paba", "Tanore"]
};

const Search = () => {
    const axiosPublic = useAxiosPublic();
    const [filters, setFilters] = useState(null);

    // TanStack Query: fetch donors when filters set
    const { data: donors = [], isLoading, refetch } = useQuery({
        queryKey: ['search-donors', filters],
        enabled: !!filters,
        queryFn: async () => {
            const res = await axiosPublic.get('/search', { params: filters });
            return res.data;
        },
    });

    const handleSubmit = e => {
        e.preventDefault();
        if (!filters?.bloodGroup || !filters?.district || !filters?.upazila) {
            return Swal.fire('Missing Fields', 'Please select all filters.', 'error');
        }
        refetch();
    };

    return (
        <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
            <h2 className="text-2xl font-semibold text-primary">Search Donors</h2>

            {/* Search Form */}
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <select
                    className="select select-bordered w-full"
                    defaultValue=""
                    onChange={e =>
                        setFilters(f => ({ ...f, bloodGroup: e.target.value }))
                    }
                >
                    <option value="" disabled>Select Blood Group</option>
                    {bloodGroups.map(bg => <option key={bg} value={bg}>{bg}</option>)}
                </select>

                <select
                    className="select select-bordered w-full"
                    defaultValue=""
                    onChange={e =>
                        setFilters(f => ({ ...f, district: e.target.value, upazila: '' }))
                    }
                >
                    <option value="" disabled>Select District</option>
                    {districts.map(d => <option key={d} value={d}>{d}</option>)}
                </select>

                <select
                    className="select select-bordered w-full"
                    value={filters?.upazila || ""}
                    onChange={e =>
                        setFilters(f => ({ ...f, upazila: e.target.value }))
                    }
                >
                    <option value="" disabled>Select Upazila</option>
                    {(filters?.district ? upazilasData[filters.district] : []).map(u => (
                        <option key={u} value={u}>{u}</option>
                    ))}
                </select>

                <button type="submit" className="btn btn-primary md:col-span-3">
                    Search
                </button>
            </form>

            {/* Results */}
            {isLoading ? (
                <p>Searching...</p>
            ) : donors.length === 0 && filters ? (
                <p className="text-center">No donors found.</p>
            ) : (
                donors.length > 0 && (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {donors.map(d => (
                            <div key={d._id} className="card bg-base-100 shadow p-6 border rounded-lg">
                                <div className="flex items-center mb-4">
                                    <img
                                        src={d.avatar || '/avatar.png'}
                                        alt="avatar"
                                        className="w-12 h-12 rounded-full mr-4"
                                    />
                                    <h3 className="text-lg font-bold">{d.name}</h3>
                                </div>
                                <p><strong>Blood Group:</strong> {d.bloodGroup}</p>
                                <p><strong>Location:</strong> {d.district}, {d.upazila}</p>
                                <p><strong>Email:</strong> {d.email}</p>
                                <button
                                    className="btn btn-sm btn-outline btn-primary mt-4"
                                    onClick={() => Swal.fire({
                                        icon: 'info',
                                        title: 'Contact Info',
                                        html: `<p>Email: ${d.email}</p><p>Phone: ${d.phone || 'N/A'}</p>`
                                    })}
                                >
                                    View Contact
                                </button>
                            </div>
                        ))}
                    </div>
                )
            )}
        </div>
    );
};

export default Search;
