// src/pages/Login/Login.jsx
import React, { useContext, useState } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import AuthContext from "../../Auth/AuthContext";
import Swal from "sweetalert2";

const Login = () => {
    const { userLogin, registrationWithGoogleMama } = useContext(AuthContext);
    const [form, setForm] = useState({ email: "", password: "" });
    const navigate = useNavigate();
    const location = useLocation();
    const from = location.state || "/dashboard";

    const handleChange = e => {
        const { name, value } = e.target;
        setForm(f => ({ ...f, [name]: value }));
    };

    const handleSubmit = async e => {
        e.preventDefault();
        try {
            await userLogin(form.email, form.password);
            Swal.fire("Welcome back!", "You’ve logged in successfully.", "success");
            navigate(from, { replace: true });
        } catch (err) {
            Swal.fire("Login Failed", err.message, "error");
        }
    };

    const handleGoogle = async () => {
        try {
            await registrationWithGoogleMama();
            Swal.fire("Welcome!", "Logged in with Google.", "success");
            navigate(from, { replace: true });
        } catch (err) {
            Swal.fire("Google Login Failed", err.message, "error");
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-base-200">
            <div className="w-full max-w-md bg-base-100 p-8 rounded shadow">
                <h2 className="text-2xl font-bold mb-6 text-center">Login</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="label">Email</label>
                        <input
                            type="email"
                            name="email"
                            value={form.email}
                            onChange={handleChange}
                            required
                            className="input input-bordered w-full"
                        />
                    </div>
                    <div>
                        <label className="label">Password</label>
                        <input
                            type="password"
                            name="password"
                            value={form.password}
                            onChange={handleChange}
                            required
                            className="input input-bordered w-full"
                        />
                    </div>
                    <button type="submit" className="btn btn-primary w-full">
                        Log In
                    </button>
                </form>
                <div className="divider">OR</div>
                <button
                    onClick={handleGoogle}
                    className="btn btn-outline w-full mb-4"
                >
                    Continue with Google
                </button>
                <p className="text-center">
                    Don’t have an account?{" "}
                    <Link to="/signup" className="text-primary font-semibold">
                        Sign up
                    </Link>
                </p>
            </div>
        </div>
    );
};

export default Login;
