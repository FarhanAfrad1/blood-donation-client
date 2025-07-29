
import axios from "axios";

const useAxiosPublic = () => {
    const instance = axios.create({
        baseURL: "https://bood-donor-project-sever.vercel.app",
    });

    return instance;
};

export default useAxiosPublic;
