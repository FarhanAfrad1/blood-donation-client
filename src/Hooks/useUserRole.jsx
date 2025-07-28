// src/Hooks/useUserRole.js
import { useQuery } from '@tanstack/react-query';
import useAxiosSecure from './useAxiosSecure';
import { useContext, useEffect, useState } from 'react';
import AuthContext from '../Auth/AuthContext';

const useUserRole = () => {
    const [role, setRole] = useState("")
    const axiosSecure = useAxiosSecure();
    const { user } = useContext(AuthContext);
    useEffect(() => {
        axiosSecure.get(`/users?email=${user.email}`)
            .then(res => {
                console.log(res.data)
                setRole(res.data)
            })
    }, [user, axiosSecure])

    // const { data: role, isLoading } = useQuery({
    //     queryKey: ['role', user?.email],
    //     enabled: !!user?.email && !!axiosSecure,
    //     queryFn: async () => {
    //         const res = await axiosSecure.get(`/users/role?email=${user.email}`);
    //         return res.data.role;
    //     }
    // });

    return { role };
};

export default useUserRole;
