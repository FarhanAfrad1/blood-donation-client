// src/pages/Search/Search.jsx
import React, { useEffect, useState } from 'react';
import useAxiosPublic from '../../Hooks/useAxiosPublic';
import Swal from 'sweetalert2';

const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

const Search = () => {
    const axiosPublic = useAxiosPublic();
    const [locationData, setLocationData] = useState({});
    const [donor, setDonor] = useState([])
    const [filters, setFilters] = useState({
        bloodGroup: "",
        district: "",
        upazila: ""
    });

    // Load JSON from public folder
    useEffect(() => {
        fetch('/converted_district_upazila.json')
            .then(res => res.json())
            .then(data => setLocationData(data))
            .catch(err => console.error("Failed to load location data:", err));
    }, []);

    const districts = Object.keys(locationData);
    const upazilas = filters.district ? locationData[filters.district] : [];

    const handleSubmit = (e) => {
        e.preventDefault();
        const { bloodGroup, district, upazila } = filters;

        if (!bloodGroup || !district || !upazila) {
            return Swal.fire('Missing Fields', 'Please select all filters.', 'error');
        }
        console.log(filters)
        // Fetch donors with selected filters
        axiosPublic.get('/api/search', { params: filters })
            .then(res => {
                console.log("Search results:", res.data);
                setDonor(res.data)
            })
            .catch(err => {
                console.log(err)
                Swal.fire('Error', 'Failed to search donors.', 'error');
            });
    };

    return (
        <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
            <h2 className="text-2xl font-semibold text-primary">Search Donors</h2>

            {/* Search Form */}
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Blood Group */}
                <select
                    className="select select-bordered w-full"
                    value={filters.bloodGroup}
                    onChange={e => setFilters(f => ({ ...f, bloodGroup: e.target.value }))}
                >
                    <option value="">Select Blood Group</option>
                    {bloodGroups.map(bg => <option key={bg} value={bg}>{bg}</option>)}
                </select>

                {/* District */}
                <select
                    className="select select-bordered w-full"
                    value={filters.district}
                    onChange={e =>
                        setFilters(f => ({
                            ...f,
                            district: e.target.value,
                            upazila: ""
                        }))
                    }
                >
                    <option value="">Select District</option>
                    {districts.map(d => <option key={d} value={d}>{d}</option>)}
                </select>

                {/* Upazila */}
                <select
                    className="select select-bordered w-full"
                    value={filters.upazila}
                    onChange={e =>
                        setFilters(f => ({ ...f, upazila: e.target.value }))
                    }
                    disabled={!filters.district}
                >
                    <option value="">Select Upazila</option>
                    {upazilas.map(u => <option key={u} value={u}>{u}</option>)}
                </select>

                <button type="submit" className="btn btn-primary md:col-span-3">Search</button>
            </form>
            {
                donor.length > 0 && (
                    <div className="overflow-x-auto">
                        <table className="table w-full border border-gray-300">
                            <thead className="bg-gray-100">
                                <tr>
                                    <th className="py-2 px-4 border">Name</th>
                                    <th className="py-2 px-4 border">Status</th>
                                    <th className="py-2 px-4 border">Blood Group</th>
                                    <th className="py-2 px-4 border">District</th>
                                    <th className="py-2 px-4 border">Contact</th>
                                </tr>
                            </thead>
                            <tbody>
                                {donor && donor.length > 0 ? (
                                    donor.map((d, i) => (
                                        <tr key={i} className="hover:bg-gray-50">
                                            <td className="py-2 px-4 border">{d.name}</td>
                                            <td className="py-2 px-4 border">{d.status || 'Available'}</td>
                                            <td className="py-2 px-4 border">{d.bloodGroup}</td>
                                            <td className="py-2 px-4 border">{d.district}</td>
                                            <td className="py-2 px-4 border">{d.email}</td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="4" className="text-center py-4 text-gray-500">
                                            No donors found.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                )
            }
        </div>
    );
};

export default Search;
