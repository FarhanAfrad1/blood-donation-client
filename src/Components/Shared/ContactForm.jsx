// src/Components/Shared/ContactForm.jsx
import React, { useState } from "react";
import Swal from "sweetalert2";

const ContactForm = () => {
    const [form, setForm] = useState({
        name: "",
        email: "",
        message: "",
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((f) => ({ ...f, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const { name, email, message } = form;
        if (!name || !email || !message) {
            return Swal.fire({
                icon: "error",
                title: "Missing fields",
                text: "Please fill out all fields.",
            });
        }
        // In a real app you'd POST to your API here.
        Swal.fire({
            icon: "success",
            title: "Message Sent",
            text: "Thank you for contacting us. We'll be in touch shortly.",
        });
        setForm({ name: "", email: "", message: "" });
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label className="label">Your Name</label>
                <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    className="input input-bordered w-full"
                    placeholder="John Doe"
                />
            </div>
            <div>
                <label className="label">Your Email</label>
                <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    className="input input-bordered w-full"
                    placeholder="john@example.com"
                />
            </div>
            <div>
                <label className="label">Message</label>
                <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows={4}
                    className="textarea textarea-bordered w-full"
                    placeholder="How can we help you?"
                ></textarea>
            </div>
            <button type="submit" className="btn btn-primary w-full">
                Send Message
            </button>
        </form>
    );
};

export default ContactForm;
