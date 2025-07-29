// src/pages/Funding/FundCheckoutWrapper.jsx
import React from 'react';
import { useParams } from 'react-router';
import FundCheckout from './FundCheckout';

const FundCheckoutWrapper = () => {
    const { amount } = useParams();
    return <FundCheckout amount={parseFloat(amount)} />;
};

export default FundCheckoutWrapper;
