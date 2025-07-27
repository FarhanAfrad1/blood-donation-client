// src/Hooks/useUserRole.js
import { useQuery } from '@tanstack/react-query';
import useAxiosSecure from './useAxiosSecure';
import { useContext } from 'react';
import AuthContext from '../Auth/AuthContext';

const useUserRole = () => {
    const axiosSecure = useAxiosSecure();
    const { user } = useContext(AuthContext);

    const { data: role, isLoading } = useQuery({
        queryKey: ['role', user?.email],
        enabled: !!user?.email && !!axiosSecure,
        queryFn: async () => {
            const res = await axiosSecure.get(`/users/role?email=${user.email}`);
            return res.data.role;
        }
    });

    return { role, isLoading };
};

export default useUserRole;
