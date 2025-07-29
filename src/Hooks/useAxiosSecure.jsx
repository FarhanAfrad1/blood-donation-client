import axios from "axios";
import { useContext, useEffect, useState } from "react";
import AuthContext from "../Auth/AuthContext";
import { getIdToken } from "firebase/auth";
import { auth } from "../Firebase/firebase.config";

const useAxiosSecure = () => {
    const { user } = useContext(AuthContext);
    // const [instance, setInstance] = useState(null);

    // useEffect(() => {
    //     const createInstance = async () => {
    //         if (user) {
    //             try {
    //                 const token = await user.getIdToken(); // 🔒 get fresh token


    //                 const secureAxios = axios.create({
    //                     baseURL: "http://localhost:3000", // change to your deployed API baseURL in production
    //                     headers: {
    //                         authorization: `Bearer ${token}`,
    //                     },
    //                 });
    //                 setInstance(secureAxios);
    //             } catch (error) {
    //                 console.error("Error generating token:", error);
    //             }
    //         }
    //     };

    //     createInstance();
    // }, [user]);
    const instance = axios.create({
        baseURL: "https://bood-donor-project-sever.vercel.app", // change to your deployed API baseURL in production
        headers: {
            authorization: `Bearer ${user.accessToken}`,
        },
    });
    // console.log(instance)
    return instance;
};

export default useAxiosSecure;
