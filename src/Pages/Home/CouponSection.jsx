import React from 'react';

// Sample coupons (you can fetch these from DB later)
const coupons = [
  {
    code: 'SKY10',
    discount: 10,
    description: 'Get 10% off your rent this month!',
  },
  {
    code: 'FIRSTRENT50',
    discount: 50,
    description: 'Flat 50% off for your first rent payment.',
  },
  {
    code: 'FESTIVE25',
    discount: 25,
    description: 'Enjoy 25% festive discount – limited time!',
  },
];

const CouponSection = () => {
  return (
    <section className="py-20 px-4 bg-gradient-to-br from-orange-50 to-white">
      <div className="max-w-6xl mx-auto text-center" data-aos="fade-up">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
          🎁 Exclusive Coupons for You
        </h2>
        <p className="text-gray-600 mb-12 max-w-xl mx-auto">
          Apply any of these valid coupon codes during payment and save big on your rent!
        </p>

        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
          {coupons.map((coupon, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg border border-orange-100 p-6 hover:shadow-xl transition duration-300 transform hover:scale-[1.03]"
              data-aos="zoom-in"
              data-aos-delay={index * 100}
            >
              <div className="mb-4">
                <span className="inline-block bg-orange-100 text-orange-600 font-bold text-sm px-3 py-1 rounded-full">
                  {coupon.code}
                </span>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                {coupon.discount}% OFF
              </h3>
              <p className="text-gray-600 text-sm">{coupon.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CouponSection;
