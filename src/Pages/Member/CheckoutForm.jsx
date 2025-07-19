import React, { useState, useEffect } from 'react';
import { CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import Swal from 'sweetalert2';
import useAxiosSecure from '../../Hooks/useAxiosSecure';
 // For backend API calls

const CheckoutForm = ({ paymentDetails, onPaymentSuccess }) => {
    const stripe = useStripe();
    const elements = useElements();
    const axiosSecure = useAxiosSecure();

    const [clientSecret, setClientSecret] = useState('');
    const [processing, setProcessing] = useState(false);
    const [cardError, setCardError] = useState('');

    const { rent, userEmail } = paymentDetails;

    useEffect(() => {
        // Create Payment Intent on the backend
        if (rent && rent > 0) { // Only create intent if rent is a valid positive number
            axiosSecure.post('/create-payment-intent', { price: rent })
                .then(res => {
                    console.log('Client Secret received:', res.data.clientSecret);
                    setClientSecret(res.data.clientSecret);
                })
                .catch(err => {
                    console.error('Error creating payment intent:', err);
                    setCardError('Failed to initialize payment. Please try again.');
                    Swal.fire('Error', 'Could not initialize payment. Please try again.', 'error');
                });
        }
    }, [rent, axiosSecure]);

    const handleSubmit = async (event) => {
        event.preventDefault();

        if (!stripe || !elements) {
            return; // Stripe.js has not yet loaded.
        }

        const card = elements.getElement(CardElement);

        if (card === null) {
            return;
        }

        setProcessing(true);
        setCardError(''); // Clear previous errors

        // Confirm card payment
        const { paymentIntent, error: confirmError } = await stripe.confirmCardPayment(
            clientSecret,
            {
                payment_method: {
                    card: card,
                    billing_details: {
                        email: userEmail || 'anonymous@example.com', // Use user's email
                    },
                },
            }
        );

        if (confirmError) {
            console.error('Stripe confirm error:', confirmError);
            setCardError(confirmError.message);
            setProcessing(false);
            Swal.fire('Payment Failed', confirmError.message, 'error');
        } else if (paymentIntent.status === 'succeeded') {
            console.log('Payment Intent Succeeded:', paymentIntent);
            setCardError('');
            setProcessing(false);

            // Call the parent's success handler
            onPaymentSuccess(paymentIntent.id, paymentIntent.payment_method_types[0]);

        } else {
            // Handle other paymentIntent statuses if needed
            setCardError('Payment was not successful. Status: ' + paymentIntent.status);
            setProcessing(false);
            Swal.fire('Payment Status', 'Payment was not successful. Status: ' + paymentIntent.status, 'info');
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6 p-6 border border-orange-300 rounded-lg bg-orange-50 shadow-inner">
            <h4 className="text-xl font-semibold text-gray-800 mb-4">Card Details</h4>
            <div className="p-4 border border-gray-300 rounded-md bg-white shadow-sm">
                <CardElement
                    options={{
                        style: {
                            base: {
                                fontSize: '16px',
                                color: '#424770',
                                '::placeholder': {
                                    color: '#aab7c4',
                                },
                            },
                            invalid: {
                                color: '#9e2146',
                            },
                        },
                    }}
                />
            </div>
            {cardError && <p className="text-red-600 text-sm mt-2">{cardError}</p>}

            <button
                type="submit"
                disabled={!stripe || !clientSecret || processing}
                className="w-full bg-orange-600 text-white font-bold py-3 rounded-lg shadow-lg hover:bg-orange-700 transition-all duration-300 transform hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
                {processing ? 'Processing...' : `Pay ৳${rent?.toFixed(2) || '0.00'}`}
            </button>
        </form>
    );
};

export default CheckoutForm;