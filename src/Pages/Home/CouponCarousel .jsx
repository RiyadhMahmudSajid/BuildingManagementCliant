import React from 'react';
import { Carousel } from 'react-responsive-carousel';
import 'react-responsive-carousel/lib/styles/carousel.min.css'; // Don't forget to import the base styles

const CouponCarousel = () => {
  const coupons = [
    {
      id: 1,
      title: 'Save big on your first rent!',
      discount: '25%',
      description:
        'Apply this coupon to get 25% off on your first month\'s rent. Limited time offer.',
      code: 'RENT25',
      author: 'Building Admin',
      role: 'Property Manager',
    },
    {
      id: 2,
      title: 'No Maintenance Fee this Month!',
      discount: '100%',
      description:
        'Enjoy a free maintenance month. Use the coupon at payment checkout.',
      code: 'FREEMAINT',
      author: 'Building Admin',
      role: 'Operations Team',
    },
    {
      id: 3,
      title: '20% OFF Utility Bills',
      discount: '20%',
      description:
        'Use this coupon to get 20% off on utility bill payments this month.',
      code: 'UTILITY20',
      author: 'Building Admin',
      role: 'Finance Team',
    },
  ];

  return (
    <section className="bg-orange-50 py-16 px-4">
      <div className="max-w-6xl mx-auto text-center mb-12">
        <h2 className="text-4xl font-bold text-gray-800 mb-3">🎁 Featured Coupons</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Unlock exclusive discounts with these verified coupon codes.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {coupons.map((coupon) => (
          <div
            key={coupon.id}
            className="bg-white rounded-2xl shadow-md p-8 flex flex-col justify-between text-left hover:shadow-lg transition-shadow duration-300"
          >
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{coupon.title}</h3>
              <p className="text-4xl font-extrabold text-orange-600 mb-4">{coupon.discount}</p>
              <p className="text-gray-700 text-base mb-6">{coupon.description}</p>
            </div>

            <div className="flex items-center gap-4 mt-auto">
              <div className="w-10 h-10 rounded-full bg-orange-200 flex items-center justify-center text-orange-700 font-bold text-lg">
                {coupon.code[0]}
              </div>
              <div>
                <p className="font-semibold text-gray-800">{coupon.author}</p>
                <p className="text-sm text-gray-500">{coupon.role}</p>
              </div>
            </div>

            <a
              href="#"
              className="mt-6 inline-block text-orange-600 font-semibold hover:underline"
            >
              Apply Coupon →
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CouponCarousel;