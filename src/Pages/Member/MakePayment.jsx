import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router';
import Swal from 'sweetalert2';
import useAuth from '../../Hooks/useAuth';
import useAxiosSecure from '../../Hooks/useAxiosSecure';

const MakePayment = () => {
    const { user } = useAuth();
    const axiosSecure = useAxiosSecure();
    const navigate = useNavigate();
    const [discountedRent, setDiscountedRent] = useState(null);
    const [couponAppliedMessage, setCouponAppliedMessage] = useState('');

    const {
        data: agreementInfo = {},
        isLoading: agreementLoading,
        isError: agreementError,
        error: agreementFetchError,
    } = useQuery({
        queryKey: ['agreementInfo', user?.email],
        queryFn: async () => {
            const res = await axiosSecure.get(`/agreements/user/${user?.email}`);
            return res.data;
        },
        enabled: !!user?.email,
    });

    const {
        register,
        handleSubmit,
        setValue,
        formState: { errors },
    } = useForm();

    const handleApplyCoupon = async () => {
        const couponCode = document.getElementById('coupon').value;
        if (!couponCode) {
            Swal.fire({
                icon: 'warning',
                title: 'Empty Coupon',
                text: 'Please enter a coupon code.',
                customClass: {
                    confirmButton: 'btn btn-sm bg-orange-500 text-white hover:bg-orange-600', // Changed to orange
                },
                buttonsStyling: false,
            });
            return;
        }

        try {
            const res = await axiosSecure.get(`/coupons/${couponCode}`);
            const { discountPercentage } = res.data;

            if (discountPercentage) {
                const currentRent = agreementInfo.rent;
                if (typeof currentRent !== 'number') {
                    Swal.fire('Error', 'Invalid rent amount for discount calculation.', 'error');
                    return;
                }
                const discounted = currentRent - (currentRent * discountPercentage) / 100;
                setDiscountedRent(parseFloat(discounted.toFixed(2)));
                setCouponAppliedMessage(`Coupon Applied! You get ${discountPercentage}% discount.`);
                Swal.fire({
                    icon: 'success',
                    title: 'Success!',
                    text: `Rent reduced to ৳${discounted.toFixed(2)}`,
                    customClass: {
                        confirmButton: 'btn btn-sm bg-green-500 text-white hover:bg-green-600', // Green for success is usually good
                    },
                    buttonsStyling: false,
                });
            } else {
                setDiscountedRent(null);
                setCouponAppliedMessage('');
                Swal.fire({
                    icon: 'error',
                    title: 'Invalid Coupon',
                    text: 'The coupon code is not valid or expired.',
                    customClass: {
                        confirmButton: 'btn btn-sm bg-red-500 text-white hover:bg-red-600', // Red for error is good
                    },
                    buttonsStyling: false,
                });
            }
        } catch (err) {
            console.error('Error applying coupon:', err);
            setDiscountedRent(null);
            setCouponAppliedMessage('');
            Swal.fire({
                icon: 'error',
                title: 'Error',
                text: err.response?.data?.message || 'Failed to apply coupon. Please try again.',
                customClass: {
                    confirmButton: 'btn btn-sm bg-red-500 text-white hover:bg-red-600',
                },
                buttonsStyling: false,
            });
        }
    };

    const onSubmit = (data) => {
        if (!agreementInfo?._id || !agreementInfo?.rent) {
            Swal.fire('Error', 'Agreement information is missing. Please refresh the page.', 'error');
            return;
        }

        const paymentData = {
            ...data,
            rent: discountedRent !== null ? discountedRent : agreementInfo.rent,
            userEmail: user?.email,
            agreementId: agreementInfo._id,
            status: 'unpaid',
            paymentDate: new Date().toISOString(),
            monthPaidFor: data.month,
        };

        navigate('/dashboard/payment-page', { state: paymentData });
    };

    // Loading State
    if (agreementLoading) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-gray-50">
                <span className="loading loading-spinner loading-lg text-orange-500"></span> {/* Changed to orange */}
                <p className="ml-3 text-lg text-gray-700">Loading agreement details...</p>
            </div>
        );
    }

    // Error State
    if (agreementError) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen bg-red-50 text-red-700 p-6">
                <p className="text-xl font-semibold mb-4">Error loading agreement:</p>
                <p className="text-md text-center">{agreementFetchError?.message || 'Failed to fetch your agreement details.'}</p>
                <p className="text-sm mt-2">Please ensure you have an active agreement or try again later.</p>
            </div>
        );
    }

    // No Agreement Found State
    if (!agreementInfo || Object.keys(agreementInfo).length === 0) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 text-gray-700 p-6">
                <p className="text-xl font-semibold mb-4">No active agreement found for your account.</p>
                <p className="text-md text-center">Please contact the admin if you believe this is an error.</p>
                <button
                    onClick={() => navigate('/dashboard')}
                    className="mt-6 px-6 py-3 bg-orange-600 text-white rounded-lg shadow-md hover:bg-orange-700 transition-colors duration-300" // Changed to orange
                >
                    Go to Dashboard
                </button>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50 py-12 px-4 sm:px-6 lg:px-8 flex items-center justify-center"> {/* Changed gradient */}
            <div className="max-w-xl w-full bg-white rounded-xl shadow-2xl overflow-hidden transform transition-all duration-300 hover:scale-[1.01]">
                <div className="bg-gradient-to-r from-orange-500 to-red-600 p-8 text-white text-center"> {/* Changed gradient */}
                    <h2 className="text-3xl font-extrabold mb-2">Secure Rent Payment</h2>
                    <p className="text-lg opacity-90">Effortlessly manage your monthly rent.</p>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="p-8 space-y-6">
                    {/* User Email */}
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Your Email</label>
                        <input
                            type="email"
                            id="email"
                            readOnly
                            value={user?.email || ''}
                            className="input input-bordered w-full bg-gray-100 cursor-not-allowed border-gray-300 focus:ring-orange-500 focus:border-orange-500 rounded-md" // Changed focus ring
                        />
                    </div>

                    {/* Agreement Details */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                            <label htmlFor="floor" className="block text-sm font-medium text-gray-700 mb-1">Floor</label>
                            <input
                                type="text"
                                id="floor"
                                readOnly
                                value={agreementInfo.floor || ''}
                                className="input input-bordered w-full bg-gray-100 cursor-not-allowed border-gray-300 rounded-md"
                            />
                        </div>
                        <div>
                            <label htmlFor="block" className="block text-sm font-medium text-gray-700 mb-1">Block</label>
                            <input
                                type="text"
                                id="block"
                                readOnly
                                value={agreementInfo.block || ''}
                                className="input input-bordered w-full bg-gray-100 cursor-not-allowed border-gray-300 rounded-md"
                            />
                        </div>
                        <div>
                            <label htmlFor="room" className="block text-sm font-medium text-gray-700 mb-1">Room</label>
                            <input
                                type="text"
                                id="room"
                                readOnly
                                value={agreementInfo.room || ''}
                                className="input input-bordered w-full bg-gray-100 cursor-not-allowed border-gray-300 rounded-md"
                            />
                        </div>
                    </div>

                    {/* Rent Amount */}
                    <div>
                        <label htmlFor="rent" className="block text-sm font-medium text-gray-700 mb-1">Current Rent (BDT)</label>
                        <input
                            type="text"
                            id="rent"
                            readOnly
                            value={
                                discountedRent !== null
                                    ? `৳${discountedRent}`
                                    : agreementInfo.rent ? `৳${agreementInfo.rent}` : ''
                            }
                            className="input input-bordered w-full font-bold text-lg bg-orange-50 border-orange-300 focus:ring-orange-500 focus:border-orange-500 rounded-md" // Changed colors
                        />
                    </div>

                    {/* Month Selection */}
                    <div>
                        <label htmlFor="month" className="block text-sm font-medium text-gray-700 mb-1">Select Month to Pay For</label>
                        <select
                            id="month"
                            {...register('month', { required: 'Month is required.' })}
                            className="select select-bordered w-full bg-gray-50 border-gray-300 focus:ring-orange-500 focus:border-orange-500 rounded-md" // Changed focus ring
                        >
                            <option value="">Choose a month</option>
                            {[
                                'January', 'February', 'March', 'April', 'May', 'June',
                                'July', 'August', 'September', 'October', 'November', 'December'
                            ].map((month) => (
                                <option key={month} value={month}>{month}</option>
                            ))}
                        </select>
                        {errors.month && <p className="text-red-600 text-xs mt-1">{errors.month.message}</p>}
                    </div>

                    {/* Coupon Section */}
                    <div className="space-y-2 p-4 bg-orange-50 border border-orange-200 rounded-lg shadow-sm"> {/* Changed colors */}
                        <label htmlFor="coupon" className="block text-sm font-medium text-gray-700">Have a Coupon?</label>
                        <div className="flex gap-3">
                            <input
                                type="text"
                                id="coupon"
                                placeholder="Enter Coupon Code"
                                className="input input-bordered flex-grow bg-white border-gray-300 focus:ring-orange-500 focus:border-orange-500 rounded-md" // Changed focus ring
                            />
                            <button
                                type="button"
                                onClick={handleApplyCoupon}
                                className="btn bg-orange-600 text-white hover:bg-orange-700 transition-colors duration-300 px-6 py-2 rounded-md shadow-md focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2" // Changed colors
                            >
                                Apply
                            </button>
                        </div>
                        {couponAppliedMessage && (
                            <p className="text-green-600 text-sm mt-2">{couponAppliedMessage}</p>
                        )}
                    </div>

                    {/* Proceed to Pay Button */}
                    <button
                        type="submit"
                        className="w-full bg-orange-600 text-white font-bold py-3 rounded-lg shadow-lg hover:bg-orange-700 transition-all duration-300 transform hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2" // Changed colors
                    >
                        Proceed to Pay
                    </button>
                </form>
            </div>
        </div>
    );
};

export default MakePayment;