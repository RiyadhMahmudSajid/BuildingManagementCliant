import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router'; // Changed to react-router-dom for Link, useLocation, useNavigate
import Swal from 'sweetalert2';
import useAxiosSecure from '../../Hooks/useAxiosSecure';
import useAuth from '../../Hooks/useAuth';

// Stripe Imports
import { Elements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import CheckoutForm from './CheckoutForm';

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY);

const PaymentPage = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const axiosSecure = useAxiosSecure();
    const { user } = useAuth();

    const [paymentDetails, setPaymentDetails] = useState(null);
    const [isAlreadyPaid, setIsAlreadyPaid] = useState(false); // New state to track if already paid

    // --- handlePaymentSuccess ফাংশনটিকে এখানে সংজ্ঞায়িত করুন ---
    const handlePaymentSuccess = async (transactionId, paymentMethodType) => {
        // This function would be called by your payment gateway's callback logic
        if (!paymentDetails) return; // Ensure paymentDetails is available

        const paymentConfirmationData = {
            userEmail: paymentDetails.userEmail,
            agreementId: paymentDetails.agreementId,
            monthPaidFor: paymentDetails.monthPaidFor,
            rentPaid: paymentDetails.rent,
            transactionId: transactionId, // Received from payment gateway
            paymentMethod: paymentMethodType, // e.g., 'card'
            paymentDate: new Date().toISOString(),
            status: 'paid', // Update status to paid
            // Add any other details from the payment gateway response
        };

        try {
            // Update the agreement status or save payment history in your backend
            const res = await axiosSecure.post('/payments', paymentConfirmationData); // A new endpoint for payment records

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
            } else {
                Swal.fire('Info', 'Payment recorded, but no new entry created. Check backend.', 'info');
                navigate('/dashboard/payment-history');
            }
        } catch (error) {
            console.error('Error confirming payment on backend:', error);
            Swal.fire({
                icon: 'error',
                title: 'Payment Confirmation Failed',
                text: error.response?.data?.message || 'Your payment was processed, but we could not confirm it on our end. Please contact support with your transaction ID.',
                customClass: {
                    confirmButton: 'btn btn-sm bg-red-500 text-white hover:bg-red-600',
                },
                buttonsStyling: false,
            });
        }
    };
    // --- handlePaymentSuccess ফাংশন সংজ্ঞা শেষ ---


    useEffect(() => {
        if (location.state) {
            const details = location.state;
            setPaymentDetails(details);
            console.log("Payment Details received:", details);

            // --- New Check: Verify if this month is already paid ---
            const checkPaymentStatus = async () => {
                try {
                    const res = await axiosSecure.get(`/payments/check-paid?agreementId=${details.agreementId}&monthPaidFor=${details.monthPaidFor}`);
                    if (res.data.isPaid) {
                        setIsAlreadyPaid(true);
                        Swal.fire({
                            icon: 'info',
                            title: 'Already Paid!',
                            text: `The rent for ${details.monthPaidFor} for this agreement has already been paid.`,
                            customClass: {
                                confirmButton: 'btn btn-sm bg-blue-500 text-white hover:bg-blue-600',
                            },
                            buttonsStyling: false,
                        }).then(() => {
                            navigate('/dashboard/payment-history'); // Redirect to payment history
                        });
                    }
                } catch (error) {
                    console.error('Error checking payment status:', error);
                    // Handle error, maybe still allow payment or show a warning
                    Swal.fire({
                        icon: 'error',
                        title: 'Error checking payment status',
                        text: 'Could not verify if this month is already paid. Please proceed with caution or try again later.',
                        customClass: {
                            confirmButton: 'btn btn-sm bg-red-500 text-white hover:bg-red-600',
                        },
                        buttonsStyling: false,
                    });
                }
            };
            checkPaymentStatus();
            // --- End New Check ---

        } else {
            Swal.fire({
                icon: 'error',
                title: 'Payment Error',
                text: 'No payment details found. Please try again from the payment page.',
                customClass: {
                    confirmButton: 'btn btn-sm bg-red-500 text-white hover:bg-red-600',
                },
                buttonsStyling: false,
            }).then(() => {
                navigate('/dashboard/make-payment');
            });
        }
    }, [location.state, navigate, axiosSecure]); // Add axiosSecure to dependency array

    // If paymentDetails are still loading or it's already paid, show loading/info
    if (!paymentDetails || isAlreadyPaid) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-gray-50">
                <span className="loading loading-spinner loading-lg text-orange-500"></span>
                <p className="ml-3 text-lg text-gray-700">
                    {isAlreadyPaid ? 'Redirecting...' : 'Loading payment details...'}
                </p>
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

                    {/* Stripe Payment Form Integration */}
                    <div className="mt-8">
                        {paymentDetails.rent && (
                            <Elements stripe={stripePromise}>
                                <CheckoutForm
                                    paymentDetails={paymentDetails}
                                    onPaymentSuccess={handlePaymentSuccess}
                                />
                            </Elements>
                        )}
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