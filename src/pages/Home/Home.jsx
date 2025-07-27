import React from 'react';
import { Link } from 'react-router-dom';
import { FaHeartbeat, FaHandHoldingHeart, FaTint } from 'react-icons/fa';

const Home = () => {
    return (
        <div className="space-y-16">

            {/* 🔴 Hero Section */}
            <section className="bg-gradient-to-r from-red-100 to-white py-16 text-center rounded-xl shadow">
                <h1 className="text-4xl md:text-5xl font-bold text-red-700 mb-6">
                    Be a Hero, Donate Blood, Save Lives
                </h1>
                <p className="text-lg mb-8 text-gray-700 max-w-xl mx-auto">
                    Your one donation can bring hope to someone in need. Join our mission today.
                </p>
                <div className="flex justify-center gap-4">
                    <Link to="/signup" className="btn btn-primary">
                        Join as a Donor
                    </Link>
                    <Link to="/search" className="btn btn-outline btn-error">
                        Search Donors
                    </Link>
                </div>
            </section>

            {/* ❤️ Featured Section */}
            <section className="text-center">
                <h2 className="text-3xl font-semibold mb-10 text-primary">Why Donate Blood?</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="card bg-base-100 shadow-xl p-6 border">
                        <FaHeartbeat className="text-4xl text-red-600 mb-4 mx-auto" />
                        <h3 className="text-xl font-bold mb-2">Save Lives</h3>
                        <p className="text-gray-600">Every drop of blood you donate can save up to 3 lives.</p>
                    </div>
                    <div className="card bg-base-100 shadow-xl p-6 border">
                        <FaHandHoldingHeart className="text-4xl text-pink-500 mb-4 mx-auto" />
                        <h3 className="text-xl font-bold mb-2">Build Community</h3>
                        <p className="text-gray-600">Join a community of donors who care for others in need.</p>
                    </div>
                    <div className="card bg-base-100 shadow-xl p-6 border">
                        <FaTint className="text-4xl text-indigo-600 mb-4 mx-auto" />
                        <h3 className="text-xl font-bold mb-2">Health Benefits</h3>
                        <p className="text-gray-600">Donating regularly helps improve your heart health.</p>
                    </div>
                </div>
            </section>

            {/* 📞 Contact Section */}
            <section className="bg-base-200 p-10 rounded-xl shadow">
                <h2 className="text-3xl font-semibold mb-6 text-center">Contact Us</h2>
                <div className="grid md:grid-cols-2 gap-8">
                    {/* Contact Form */}
                    <form className="space-y-4">
                        <input type="text" placeholder="Your Name" className="input input-bordered w-full" />
                        <input type="email" placeholder="Your Email" className="input input-bordered w-full" />
                        <textarea className="textarea textarea-bordered w-full" rows="4" placeholder="Your Message"></textarea>
                        <button className="btn btn-primary">Send Message</button>
                    </form>

                    {/* Contact Info */}
                    <div className="text-left space-y-4">
                        <h3 className="text-xl font-bold">BloodCare Support</h3>
                        <p><strong>Email:</strong> support@bloodcare.org</p>
                        <p><strong>Phone:</strong> +8801XXXXXXXXX</p>
                        <p><strong>Address:</strong> Dhaka, Bangladesh</p>
                    </div>
                </div>
            </section>

        </div>
    );
};

export default Home;
