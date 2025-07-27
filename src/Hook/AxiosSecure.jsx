// src/Hooks/useAxiosSecure.js
import axios from "axios";
import { useContext, useEffect, useState } from "react";
import AuthContext from "../Auth/AuthContext";
import { getIdToken } from "firebase/auth";
import { auth } from "../Firebase/firebase.config";

const useAxiosSecure = () => {
    const { user } = useContext(AuthContext);
    const [instance, setInstance] = useState(null);

    useEffect(() => {
        const createInstance = async () => {
            if (user) {
                const token = await getIdToken(auth.currentUser, true); // get fresh token

                const secureAxios = axios.create({
                    baseURL: "http://localhost:3000",
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                });

                setInstance(secureAxios);
            }
        };

        createInstance();
    }, [user]);

    return instance;
};

export default useAxiosSecure;
