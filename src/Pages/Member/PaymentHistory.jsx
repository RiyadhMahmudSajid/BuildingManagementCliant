import React from 'react';

import { useQuery } from '@tanstack/react-query';
import moment from 'moment'; // For date formatting
import useAuth from '../../Hooks/useAuth';
import useAxiosSecure from '../../Hooks/useAxiosSecure';

const PaymentHistory = () => {
    const { user, loading } = useAuth(); // Get current user from useAuth hook
    const axiosSecure = useAxiosSecure();

    // Use TanStack Query to fetch payment history
    const { data: payments = [], isLoading, isError, error } = useQuery({
        queryKey: ['paymentsHistory', user?.email], // Query key includes user email for specificity
        queryFn: async () => {
            if (!user?.email) {
                return []; // Do not fetch if user email is not available
            }
            // Fetch payment history for the logged-in user
            // Assuming your backend has an endpoint like /payments/user/:email
            const res = await axiosSecure.get(`/payments/user/${user.email}`);
            return res.data;
        },
        enabled: !!user?.email && !loading, // Only fetch if user email is available and not loading
    });

    if (loading || isLoading) {
        return (
            <div className="flex items-center justify-center min-h-[calc(100vh-100px)] bg-gray-50">
                <span className="loading loading-spinner loading-lg text-orange-500"></span>
                <p className="ml-3 text-lg text-gray-700">Loading payment history...</p>
            </div>
        );
    }

    if (isError) {
        return (
            <div className="flex items-center justify-center min-h-[calc(100vh-100px)] bg-red-50 text-red-700 text-lg font-medium p-4 rounded-lg">
                Error loading payment history: {error.message}
            </div>
        );
    }

    return (
        <div className="p-6 md:p-10 bg-gradient-to-br from-orange-50 to-red-50 min-h-screen">
            <h2 className="text-4xl font-extrabold text-center text-gray-800 mb-8 md:mb-12 border-b-4 border-orange-500 pb-2 inline-block mx-auto">
                Your Payment History
            </h2>

            {payments.length === 0 ? (
                <div className="text-center text-lg text-gray-600 mt-16 p-6 bg-white rounded-lg shadow-md">
                    <p className="font-semibold text-xl mb-4">No payment history found yet.</p>
                    <p>It looks like you haven't made any payments with us. Once you do, your payment records will appear here.</p>
                </div>
            ) : (
                <div className="overflow-x-auto bg-white rounded-xl shadow-2xl p-6">
                    <table className="table w-full table-zebra">
                        {/* head */}
                        <thead className="bg-orange-500 text-white text-lg font-semibold uppercase">
                            <tr>
                                <th className="py-3 px-4 rounded-tl-lg">#</th>
                                <th className="py-3 px-4">Agreement ID</th>
                                <th className="py-3 px-4">Room No.</th>
                                <th className="py-3 px-4">Month Paid For</th>
                                <th className="py-3 px-4 text-right">Amount (৳)</th>
                                <th className="py-3 px-4">Payment Date</th>
                                <th className="py-3 px-4 rounded-tr-lg">Transaction ID</th>
                            </tr>
                        </thead>
                        <tbody>
                            {payments.map((payment, index) => (
                                <tr key={payment._id} className="hover:bg-orange-50 transition-colors duration-200">
                                    <td className="py-3 px-4">{index + 1}</td>
                                    <td className="py-3 px-4 text-gray-700">{payment.agreementId}</td>
                                    <td className="py-3 px-4 text-gray-700 font-medium">{payment.room}</td> {/* Assuming 'room' property exists in payment object */}
                                    <td className="py-3 px-4 text-gray-700">{payment.monthPaidFor}</td>
                                    <td className="py-3 px-4 text-right text-orange-700 font-semibold">৳{payment.rentPaid?.toFixed(2)}</td>
                                    <td className="py-3 px-4 text-gray-600">{moment(payment.paymentDate).format('MMMM D, YYYY')}</td>
                                    <td className="py-3 px-4 text-gray-500 text-sm">{payment.transactionId}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default PaymentHistory;