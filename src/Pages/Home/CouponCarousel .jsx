import React, { useState } from 'react';
import Swal from 'sweetalert2';
import { useQuery } from '@tanstack/react-query';
import useAxiosSecure from '../../Hooks/useAxiosSecure'; // আপনার axiosSecure হুক ইম্পোর্ট করুন

const CouponCarousel = () => {
    const [copiedCode, setCopiedCode] = useState(null);
    const axiosSecure = useAxiosSecure(); // axiosSecure ইনস্ট্যান্স ব্যবহার করুন

    // ডেটাবেজ থেকে কুপন ফেচ করার জন্য useQuery ব্যবহার করুন
    const { data: coupons = [], isLoading, isError, error } = useQuery({
        queryKey: ['availableCoupons'], // একটি ইউনিক কোয়েরি কী দিন
        queryFn: async () => {
            const res = await axiosSecure.get('/coupons'); // আপনার সমস্ত কুপন ফেচ করার API এন্ডপয়েন্ট
            return res.data;
        }
    });

    // Loading State
    if (isLoading) {
        return (
            <div className="flex justify-center items-center py-20">
                <span className="loading loading-spinner loading-lg text-orange-500"></span>
                <p className="ml-3 text-lg text-gray-700">Loading amazing coupons...</p>
            </div>
        );
    }

    // Error State
    if (isError) {
        console.error("Error fetching coupons for carousel:", error);
        return (
            <div className="flex flex-col items-center justify-center py-20 text-red-700 bg-red-50 rounded-lg mx-auto max-w-6xl">
                <p className="text-xl font-semibold mb-2">Failed to load coupons.</p>
                <p className="text-md text-center">Please try again later. Error: {error?.message}</p>
            </div>
        );
    }

    const copyToClipboard = (code) => {
        navigator.clipboard.writeText(code)
            .then(() => {
                setCopiedCode(code);
                Swal.fire({
                    icon: 'success',
                    title: 'Copied!',
                    text: `Coupon code "${code}" copied to clipboard!`,
                    timer: 1500,
                    showConfirmButton: false,
                    customClass: {
                        popup: 'text-base',
                        title: 'text-xl',
                    }
                });
                setTimeout(() => setCopiedCode(null), 2000); // Reset copied state after 2 seconds
            })
            .catch(err => {
                console.error('Failed to copy text: ', err);
                Swal.fire({
                    icon: 'error',
                    title: 'Copy Failed!',
                    text: 'Could not copy the coupon code. Please try again.',
                });
            });
    };

    return (
        <section className="py-16 px-4 ">
            <div className="max-w-6xl mx-auto text-center mb-12">
                <h2 className="text-4xl font-bold text-gray-800 mb-3">🎁 Exclusive Member Coupons</h2>
                <p className="text-gray-600 max-w-2xl mx-auto">
                    Unlock amazing savings on your rent and utilities with these verified coupon codes.
                </p>
            </div>

            {coupons.length === 0 ? (
                <div className="text-center text-gray-500 text-lg mt-10">
                    No coupons available at the moment. Check back later!
                </div>
            ) : (
                <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {coupons.map((coupon) => (
                        <div
                            key={coupon._id} // ডেটাবেজ থেকে এলে _id ব্যবহার করুন
                            className="relative bg-white rounded-2xl shadow-lg border border-orange-100 p-6 flex flex-col justify-between overflow-hidden hover:shadow-xl transition-shadow duration-300"
                        >
                            {/* 'HOT SALE' ট্যাগ সরিয়ে দেওয়া হলো কারণ isHot ফিল্ড ডেটাবেজে নেই */}
                            
                            <div className="mb-4">
                                {/* title ফিল্ড ডেটাবেজে নেই, তাই couponCode এবং discountPercentage দিয়ে তৈরি করা হলো */}
                                <h3 className="text-xl font-semibold text-gray-800 mb-2 leading-tight">
                                    {coupon.couponCode} - {coupon.discountPercentage}% Off
                                </h3>
                                {/* discount ফিল্ড ডেটাবেজে নেই, তাই discountPercentage ব্যবহার করা হলো */}
                                <p className="text-4xl font-extrabold text-orange-600 mb-3">
                                    {coupon.discountPercentage}% Off
                                </p>
                                {/* description ফিল্ডের জন্য couponDescription ব্যবহার করা হলো */}
                                <p className="text-gray-600 text-sm">{coupon.couponDescription}</p>
                            </div>

                            <div className="mt-auto pt-4 border-t border-dashed border-gray-200">
                                <div className="flex items-center justify-between mb-3">
                                    <span className="text-xl font-bold text-gray-800 tracking-wider">
                                        {coupon.couponCode} {/* ডেটাবেজ থেকে আসা `couponCode` */}
                                    </span>
                                    <button
                                        onClick={() => copyToClipboard(coupon.couponCode)}
                                        className={`p-2 rounded-md ${copiedCode === coupon.couponCode ? 'bg-green-500 text-white' : 'bg-orange-100 text-orange-700 hover:bg-orange-200'} transition-colors duration-200`}
                                        title={copiedCode === coupon.couponCode ? 'Copied!' : 'Copy code'}
                                    >
                                        {copiedCode === coupon.couponCode ? (
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                            </svg>
                                        ) : (
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
                                            </svg>
                                        )}
                                    </button>
                                </div>
                                {/* expires বা expiryDate ফিল্ড ডেটাবেজে নেই, তাই এটি সরিয়ে দেওয়া হলো */}
                                {/* <p className="text-sm text-gray-500 text-right mt-2">Expires: N/A</p> */}
                                {/* আপনি চাইলে createdAt ডেটটি দেখাতে পারেন, যদি সেটি গুরুত্বপূর্ণ মনে করেন */}
                                <p className="text-sm text-gray-500 text-right mt-2">
                                    Created: {new Date(coupon.createdAt).toLocaleDateString()}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </section>
    );
};

export default CouponCarousel;