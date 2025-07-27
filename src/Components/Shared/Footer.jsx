// src/Components/Shared/Footer.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => (
    <footer className="footer p-10 bg-neutral text-neutral-content">
        <div>
            <span className="footer-title">BloodCare</span>
            <p>Connecting life with a drop of hope.</p>
        </div>
        <div>
            <span className="footer-title">Quick Links</span>
            <Link to="/">Home</Link>
            <Link to="/donation-requests">Requests</Link>
            <Link to="/blogs">Blogs</Link>
            <Link to="/search">Search</Link>
        </div>
        <div>
            <span className="footer-title">Contact</span>
            <a href="mailto:support@bloodcare.org">support@bloodcare.org</a>
            <a href="tel:+8801XXXXXXXXX">+8801XXXXXXXXX</a>
        </div>
    </footer>
);

export default Footer;
