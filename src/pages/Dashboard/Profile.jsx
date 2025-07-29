// src/pages/Dashboard/Profile.jsx
import { useContext, useEffect, useState } from "react";
import AuthContext from "../../Auth/AuthContext";
import useAxiosSecure from "../../Hooks/useAxiosSecure";
import { useQuery } from "@tanstack/react-query";
import Swal from "sweetalert2";

const Profile = () => {
    const { user } = useContext(AuthContext);
    const axiosSecure = useAxiosSecure();
    const [isEditing, setIsEditing] = useState(false);
    const [formState, setFormState] = useState({});

    // Fetch user profile
    const { data: userProfile = {}, refetch, isLoading } = useQuery({
        queryKey: ["user-profile", user?.email],
        enabled: !!user?.email && !!axiosSecure,
        queryFn: async () => {
            const res = await axiosSecure.get(`/get-users?email=${user.email}`);
            return res.data;
        },
    });

    useEffect(() => {
        if (userProfile) {
            setFormState(userProfile);
        }
    }, [userProfile]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormState((prev) => ({ ...prev, [name]: value }));
    };

    const handleSave = async () => {
        try {
            const res = await axiosSecure.put(`/api/profile?email=${userProfile.email}`, formState);
            if (res.data.result.modifiedCount > 0) {
                Swal.fire({
                    icon: "success",
                    title: "Updated!",
                    text: "Your profile has been updated successfully.",
                });
                refetch();
                setIsEditing(false);
            } else {
                Swal.fire({
                    icon: "info",
                    title: "No Changes",
                    text: "No fields were changed.",
                });
            }
        } catch (err) {
            console.log(err)
            Swal.fire({
                icon: "error",
                title: "Update Failed",
                text: "Something went wrong while updating your profile.",
            });
        }
    };

    if (isLoading || !formState?.email) return <div className="p-6">Loading profile...</div>;

    return (
        <div className="max-w-3xl mx-auto bg-base-100 p-8 shadow rounded">
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-semibold text-primary">My Profile</h2>
                {!isEditing ? (
                    <button className="btn btn-primary" onClick={() => setIsEditing(true)}>
                        Edit Profile
                    </button>
                ) : (
                    <div className="space-x-2">
                        <button className="btn btn-success" onClick={handleSave}>Save</button>
                        <button className="btn btn-error" onClick={() => setIsEditing(false)}>Cancel</button>
                    </div>
                )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Avatar */}
                <div className="md:col-span-2">
                    <label className="label">Avatar URL</label>
                    <input
                        type="text"
                        name="avatar"
                        className="input input-bordered w-full"
                        value={formState.avatar || ""}
                        disabled={!isEditing}
                        onChange={handleChange}
                    />
                </div>

                {/* Name */}
                <div>
                    <label className="label">Name</label>
                    <input
                        type="text"
                        name="name"
                        className="input input-bordered w-full"
                        value={formState.name || ""}
                        disabled={!isEditing}
                        onChange={handleChange}
                    />
                </div>

                {/* Email */}
                <div>
                    <label className="label">Email</label>
                    <input
                        type="email"
                        name="email"
                        className="input input-bordered w-full"
                        value={formState.email || ""}
                        disabled
                    />
                </div>

                {/* Phone */}
                <div>
                    <label className="label">Phone</label>
                    <input
                        type="text"
                        name="phone"
                        className="input input-bordered w-full"
                        value={formState.phone || ""}
                        disabled={!isEditing}
                        onChange={handleChange}
                    />
                </div>

                {/* Blood Group */}
                <div>
                    <label className="label">Blood Group</label>
                    <input
                        type="text"
                        name="bloodGroup"
                        className="input input-bordered w-full"
                        value={formState.bloodGroup || ""}
                        disabled={!isEditing}
                        onChange={handleChange}
                    />
                </div>

                {/* District */}
                <div>
                    <label className="label">District</label>
                    <input
                        type="text"
                        name="district"
                        className="input input-bordered w-full"
                        value={formState.district || ""}
                        disabled={!isEditing}
                        onChange={handleChange}
                    />
                </div>

                {/* Upazila */}
                <div>
                    <label className="label">Upazila</label>
                    <input
                        type="text"
                        name="upazila"
                        className="input input-bordered w-full"
                        value={formState.upazila || ""}
                        disabled={!isEditing}
                        onChange={handleChange}
                    />
                </div>

                {/* Role */}
                <div>
                    <label className="label">Role</label>
                    <input
                        type="text"
                        name="role"
                        className="input input-bordered w-full"
                        value={formState.role || ""}
                        disabled
                    />
                </div>
            </div>
        </div>
    );
};

export default Profile;
