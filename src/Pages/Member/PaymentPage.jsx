import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router';
import Swal from 'sweetalert2';
import useAxiosSecure from '../../Hooks/useAxiosSecure';
import useAuth from '../../Hooks/useAuth';
 // যদি দরকার হয়, user এর তথ্য পেতে
// পেমেন্ট স্ট্যাটাস আপডেট করার জন্য

// Stripe/SSLCommerz/Bkash integration related imports would go here
// For example, if using Stripe:
// import { Elements } from '@stripe/react-stripe-js';
// import { loadStripe } from '@stripe/stripe-js';
// import CheckoutForm from './CheckoutForm'; // Your actual payment form component

// const stripePromise = loadStripe(import.meta.env.VITE_PAYMENT_GATEWAY_PK); // Replace with your public key

const PaymentPage = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const axiosSecure = useAxiosSecure();
    const { user } = useAuth(); // If you need user details for payment confirmation

    const [paymentDetails, setPaymentDetails] = useState(null);

    useEffect(() => {
        if (location.state) {
            setPaymentDetails(location.state);
            console.log("Payment Details received:", location.state);
        } else {
            // If no state data, redirect back or show error
            Swal.fire({
                icon: 'error',
                title: 'Payment Error',
                text: 'No payment details found. Please try again from the payment page.',
                customClass: {
                    confirmButton: 'btn btn-sm bg-red-500 text-white hover:bg-red-600',
                },
                buttonsStyling: false,
            }).then(() => {
                navigate('/dashboard/make-payment'); // Redirect back to make payment page
            });
        }
    }, [location.state, navigate]);

    // Example of how to handle successful payment (This would come from your payment gateway callback)
    const handlePaymentSuccess = async (transactionId) => {
        // This function would be called by your payment gateway's callback logic
        if (!paymentDetails) return;

        const paymentConfirmationData = {
            userEmail: paymentDetails.userEmail,
            agreementId: paymentDetails.agreementId,
            monthPaidFor: paymentDetails.monthPaidFor,
            rentPaid: paymentDetails.rent,
            transactionId: transactionId, // Received from payment gateway
            paymentDate: new Date().toISOString(),
            status: 'paid', // Update status to paid
            // Add any other details from the payment gateway response
        };

        try {
            // Update the agreement status or save payment history in your backend
            const res = await axiosSecure.post('/payments', paymentConfirmationData); // A new endpoint for payment records
            // Or a patch to update agreement status:
            // await axiosSecure.patch(`/agreements/${paymentDetails.agreementId}`, { status: 'paid' });

            if (res.data.insertedId) { // Or other success indicator from your backend
                Swal.fire({
                    icon: 'success',
                    title: 'Payment Successful!',
                    text: `Your payment for ${paymentDetails.monthPaidFor} was successful. Transaction ID: ${transactionId}`,
                    customClass: {
                        confirmButton: 'btn btn-sm bg-green-500 text-white hover:bg-green-600',
                    },
                    buttonsStyling: false,
                }).then(() => {
                    navigate('/dashboard/payment-history'); // Redirect to payment history
                });
            }
        } catch (error) {
            console.error('Error confirming payment on backend:', error);
            Swal.fire({
                icon: 'error',
                title: 'Payment Confirmation Failed',
                text: 'Your payment was processed, but we could not confirm it on our end. Please contact support with your transaction ID.',
                customClass: {
                    confirmButton: 'btn btn-sm bg-red-500 text-white hover:bg-red-600',
                },
                buttonsStyling: false,
            });
        }
    };

    if (!paymentDetails) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-gray-50">
                <span className="loading loading-spinner loading-lg text-orange-500"></span>
                <p className="ml-3 text-lg text-gray-700">Loading payment details...</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50 py-12 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
            <div className="max-w-xl w-full bg-white rounded-xl shadow-2xl overflow-hidden">
                <div className="bg-gradient-to-r from-orange-500 to-red-600 p-8 text-white text-center">
                    <h2 className="text-3xl font-extrabold mb-2">Complete Your Payment</h2>
                    <p className="text-lg opacity-90">Please verify the details and proceed with payment.</p>
                </div>

                <div className="p-8 space-y-6">
                    <h3 className="text-2xl font-semibold text-gray-800 mb-4">Payment Summary</h3>
                    <div className="bg-gray-50 p-6 rounded-lg border border-gray-200 space-y-3">
                        <p className="flex justify-between text-lg font-medium text-gray-700">
                            <span>Email:</span> <span className="text-gray-900 font-semibold">{paymentDetails.userEmail}</span>
                        </p>
                        <p className="flex justify-between text-lg font-medium text-gray-700">
                            <span>Room:</span> <span className="text-gray-900 font-semibold">{paymentDetails.room}</span>
                        </p>
                        <p className="flex justify-between text-lg font-medium text-gray-700">
                            <span>Month:</span> <span className="text-gray-900 font-semibold">{paymentDetails.monthPaidFor}</span>
                        </p>
                        <p className="flex justify-between text-xl font-bold text-orange-700 pt-3 border-t border-gray-200">
                            <span>Amount Due:</span> <span>৳{paymentDetails.rent?.toFixed(2)}</span>
                        </p>
                    </div>

                    <p className="text-gray-600 text-center mt-6">
                        (Here you will integrate your actual payment gateway form, e.g., Stripe Checkout, SSLCommerz, Bkash, etc.)
                    </p>

                    {/* Placeholder for Payment Gateway Form */}
                    <div className="border border-dashed border-gray-300 p-10 rounded-lg text-center text-gray-500 bg-gray-50 mt-8">
                        <p className="font-semibold text-lg mb-2">Payment Gateway Integration Area</p>
                        <p className="text-sm">
                            **IMPORTANT:** Replace this section with your actual payment gateway component (e.g., Stripe Elements and CheckoutForm).
                        </p>
                        <button
                            onClick={() => handlePaymentSuccess(`TRX-${Math.random().toString(36).substring(7).toUpperCase()}`)}
                            className="mt-6 px-6 py-3 bg-green-600 text-white rounded-lg shadow-md hover:bg-green-700 transition-colors duration-300"
                        >
                            Simulate Successful Payment
                        </button>
                    </div>

                    <button
                        onClick={() => navigate('/dashboard/make-payment')}
                        className="w-full btn btn-ghost text-gray-600 hover:text-orange-600 mt-4 transition-colors duration-300"
                    >
                        Go Back to Payment Form
                    </button>
                </div>
            </div>
        </div>
    );
};

export default PaymentPage;