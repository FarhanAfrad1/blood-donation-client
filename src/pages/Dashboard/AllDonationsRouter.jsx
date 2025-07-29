// src/pages/Dashboard/AllDonationsRouter.jsx
import { useContext } from "react";
import { useQuery } from "@tanstack/react-query";
import VolunteerAllDonations from "./Volunteer/VolunteerAllDonations";
import AuthContext from "../../Auth/AuthContext";
import useAxiosSecure from "../../Hooks/useAxiosSecure";
import AllDonations from "./Admin/AllDonations";

const AllDonationsRouter = () => {
    const { user } = useContext(AuthContext);
    const axiosSecure = useAxiosSecure();

    const { data: userData = {}, isLoading } = useQuery({
        queryKey: ["current-user-role", user?.email],
        enabled: !!user?.email && !!axiosSecure,
        queryFn: async () => {
            const res = await axiosSecure.get(`/get-users?email=${user.email}`);
            return res.data;
        },
    });

    if (isLoading) return <p className="text-center mt-10">Loading...</p>;

    if (userData?.role === "admin") return <AllDonations />;
    if (userData?.role === "volunteer") return <VolunteerAllDonations />;

    return <p className="text-center text-red-500 mt-10">Unauthorized Access</p>;
};

export default AllDonationsRouter;
