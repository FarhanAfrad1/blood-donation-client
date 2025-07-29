// src/pages/Funding/FundCheckout.jsx
import React, { useEffect, useState } from 'react';
import { CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import useAxiosSecure from '../../Hooks/useAxiosSecure';
import Swal from 'sweetalert2';
import { useNavigate } from 'react-router';

const FundCheckout = ({ amount }) => {
    const stripe = useStripe();
    const elements = useElements();
    const axiosSecure = useAxiosSecure();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [clientSecret, setClientSecret] = useState('');

    useEffect(() => {
        if (amount > 0) {
            axiosSecure.post('/api/create-payment-intent', { amount })
                .then(res => setClientSecret(res.data.clientSecret));
        }
    }, [amount, axiosSecure]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        const card = elements.getElement(CardElement);
        const { paymentMethod, error } = await stripe.createPaymentMethod({
            type: 'card',
            card,
        });

        if (error) {
            Swal.fire("Payment Error", error.message, "error");
            setLoading(false);
            return;
        }

        const { paymentIntent } = await stripe.confirmCardPayment(clientSecret, {
            payment_method: paymentMethod.id
        });

        if (paymentIntent.status === 'succeeded') {
            const fundData = {
                amount,
                transactionId: paymentIntent.id,
            };

            await axiosSecure.post('/api/funds', fundData);
            Swal.fire("Success", "Thank you for your donation!", "success");
            navigate('/dashboard');
        }

        setLoading(false);
    };

    return (
        <form onSubmit={handleSubmit} className="max-w-md mx-auto p-6 bg-white shadow rounded">
            <CardElement className="p-4 border rounded mb-4" />
            <button className="btn btn-primary w-full" type="submit" disabled={!stripe || !clientSecret || loading}>
                {loading ? "Processing..." : `Pay $${amount}`}
            </button>
        </form>
    );
};

export default FundCheckout;
