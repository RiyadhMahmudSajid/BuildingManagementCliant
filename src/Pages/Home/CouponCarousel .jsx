import React, { useState } from 'react';
// import { Carousel } from 'react-responsive-carousel'; // No longer needed for coupon display
// import 'react-responsive-carousel/lib/styles/carousel.min.css'; // No longer needed for coupon display
import Swal from 'sweetalert2';

const CouponCarousel = () => {
    const [copiedCode, setCopiedCode] = useState(null);

    const coupons = [
        {
            id: 1,
            title: 'Save Big on Your First Rent!',
            discount: '25% Off',
            description: 'Apply this coupon to get 25% off on your first month\'s rent.',
            code: 'RENT25BD',
            author: 'Building Admin',
            role: 'Property Manager',
            expires: '9 days left', // Added expiry for demo
            isHot: true, // For 'Hot Sale' tag
        },
        {
            id: 2,
            title: 'No Maintenance Fee this Month!',
            discount: '100% Off',
            description: 'Enjoy a free maintenance month. Use the coupon at payment checkout.',
            code: 'FREEMAINTBD',
            author: 'Building Admin',
            role: 'Operations Team',
            expires: '7 days left',
            isHot: false,
        },
        {
            id: 3,
            title: '20% Off Utility Bills!',
            discount: '20% Off',
            description: 'Use this coupon to get 20% off on utility bill payments this month.',
            code: 'UTILITY20BD',
            author: 'Building Admin',
            role: 'Finance Team',
            expires: '12 days left',
            isHot: true, // For 'Hot Sale' tag
        },
        {
            id: 4,
            title: 'Special Discount for Loyal Members!',
            discount: '15% Off',
            description: 'As a valued member, enjoy an exclusive 15% discount on your next rent payment.',
            code: 'LOYALTY15',
            author: 'Building Admin',
            role: 'Community Lead',
            expires: '5 days left',
            isHot: false,
        },
        {
            id: 5,
            title: 'Refer & Earn Bonus!',
            discount: '$50 Bonus',
            description: 'Refer a friend to our building and get $50 credited to your account after their first payment.',
            code: 'REFER50',
            author: 'Building Admin',
            role: 'Marketing Team',
            expires: '30 days left',
            isHot: false,
        },
    ];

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

            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {coupons.map((coupon) => (
                    <div
                        key={coupon.id}
                        className="relative bg-white rounded-2xl shadow-lg border border-orange-100 p-6 flex flex-col justify-between overflow-hidden hover:shadow-xl transition-shadow duration-300"
                    >
                        {coupon.isHot && (
                            <div className="absolute top-0 left-0 bg-red-500 text-white text-xs font-bold px-3 py-1 -rotate-45 -translate-x-1/3 -translate-y-1/3 origin-bottom-left shadow-md">
                                HOT SALE
                            </div>
                        )}
                        <div className="mb-4">
                            <h3 className="text-xl font-semibold text-gray-800 mb-2 leading-tight">{coupon.title}</h3>
                            <p className="text-4xl font-extrabold text-orange-600 mb-3">{coupon.discount}</p>
                            <p className="text-gray-600 text-sm">{coupon.description}</p>
                        </div>

                        <div className="mt-auto pt-4 border-t border-dashed border-gray-200">
                            <div className="flex items-center justify-between mb-3">
                                <span className="text-xl font-bold text-gray-800 tracking-wider">
                                    {coupon.code}
                                </span>
                                <button
                                    onClick={() => copyToClipboard(coupon.code)}
                                    className={`p-2 rounded-md ${copiedCode === coupon.code ? 'bg-green-500 text-white' : 'bg-orange-100 text-orange-700 hover:bg-orange-200'} transition-colors duration-200`}
                                    title={copiedCode === coupon.code ? 'Copied!' : 'Copy code'}
                                >
                                    {copiedCode === coupon.code ? (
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
                            <p className="text-sm text-gray-500 text-right mt-2">Expires: {coupon.expires}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default CouponCarousel;