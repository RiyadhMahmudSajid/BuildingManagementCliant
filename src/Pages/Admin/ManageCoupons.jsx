import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import Swal from 'sweetalert2';
import useAxiosSecure from '../../Hooks/useAxiosSecure'; // Adjust path if necessary

// React Icons
import { FaPlus, FaTags, FaEdit, FaTrash } from 'react-icons/fa'; // Added FaEdit, FaTrash for future use (optional)

const ManageCoupons = () => {
    const axiosSecure = useAxiosSecure();
    const { register, handleSubmit, reset, formState: { errors } } = useForm();
    const [isModalOpen, setIsModalOpen] = useState(false); // State to control modal visibility

    // Fetch all coupons
    const { data: coupons = [], refetch, isLoading, isError, error } = useQuery({
        queryKey: ['allCoupons'],
        queryFn: async () => {
            const res = await axiosSecure.get('/coupons');
            return res.data;
        }
    });

    // Handle adding a new coupon
    const onSubmit = async (data) => {
        const couponData = {
            couponCode: data.couponCode,
            discountPercentage: parseFloat(data.discountPercentage), // Ensure it's a number
            couponDescription: data.couponDescription,
            // You might want to add createdAt, createdBy (admin's email/id) here
            createdAt: new Date().toISOString()
        };

        try {
            const res = await axiosSecure.post('/coupons', couponData);
            if (res.data.insertedId) { // MongoDB insert result usually has insertedId
                Swal.fire({
                    icon: 'success',
                    title: 'Coupon Added!',
                    text: `Coupon "${couponData.couponCode}" has been added successfully.`,
                    customClass: {
                        confirmButton: 'bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded',
                    },
                    buttonsStyling: false,
                });
                reset(); // Clear form fields
                setIsModalOpen(false); // Close the modal
                refetch(); // Re-fetch coupons to update the table
            } else {
                Swal.fire('Error', 'Failed to add coupon. Please try again.', 'error');
            }
        } catch (err) {
            console.error('Error adding coupon:', err);
            Swal.fire('Error', err.response?.data?.message || 'Failed to add coupon. It might already exist.', 'error');
        }
    };

    if (isLoading) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-gray-50">
                <span className="loading loading-spinner loading-lg text-orange-500"></span>
                <p className="ml-3 text-lg text-gray-700">Loading coupons...</p>
            </div>
        );
    }

    if (isError) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen bg-red-50 text-red-700 p-6">
                <p className="text-xl font-semibold mb-4">Error loading coupons:</p>
                <p className="text-md text-center">{error?.message || 'Failed to fetch coupon data.'}</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50 p-6 sm:p-10 lg:p-12">
            <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-2xl overflow-hidden">
                {/* Header Section */}
                <div className="bg-gradient-to-r from-orange-500 to-red-600 text-white p-8 md:p-10 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                        <FaTags className="text-5xl md:text-6xl" />
                        <div>
                            <h2 className="text-3xl md:text-4xl font-extrabold mb-1">Manage Coupons</h2>
                            <p className="text-lg opacity-90">View and add discount coupons for your residents.</p>
                        </div>
                    </div>
                    {/* Add Coupon Button */}
                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="btn bg-white text-orange-600 hover:bg-gray-100 border-none transition-colors duration-300 transform hover:scale-105 flex items-center gap-2 px-6 py-3 rounded-full shadow-lg"
                    >
                        <FaPlus className="text-xl" />
                        <span className="text-lg font-semibold">Add New Coupon</span>
                    </button>
                </div>

                {/* Content Section */}
                <div className="p-8 md:p-10">
                    {coupons.length === 0 ? (
                        <div className="flex flex-col items-center justify-center py-20 text-gray-600">
                            <FaTags className="text-6xl mb-4 text-orange-500" />
                            <p className="text-xl font-semibold">No coupons found at the moment.</p>
                            <p className="text-md mt-2">Click "Add New Coupon" to get started.</p>
                        </div>
                    ) : (
                        <div className="overflow-x-auto shadow-lg rounded-lg border border-gray-200">
                            <table className="table w-full text-left">
                                {/* Table Header */}
                                <thead className="bg-gray-100 text-gray-700 uppercase text-sm font-semibold">
                                    <tr>
                                        <th className="py-3 px-6">#</th>
                                        <th className="py-3 px-6">Coupon Code</th>
                                        <th className="py-3 px-6">Discount %</th>
                                        <th className="py-3 px-6">Description</th>
                                        <th className="py-3 px-6 text-center">Actions</th> {/* For future Edit/Delete */}
                                    </tr>
                                </thead>
                                {/* Table Body */}
                                <tbody>
                                    {coupons.map((coupon, idx) => (
                                        <tr key={coupon._id} className="border-b border-gray-200 last:border-b-0 hover:bg-gray-50 transition-colors">
                                            <td className="py-4 px-6 font-medium text-gray-900">{idx + 1}</td>
                                            <td className="py-4 px-6 font-semibold text-orange-600">{coupon.couponCode}</td>
                                            <td className="py-4 px-6">{coupon.discountPercentage}%</td>
                                            <td className="py-4 px-6">{coupon.couponDescription}</td>
                                            <td className="py-4 px-6 text-center">
                                                {/* Future: Edit/Delete buttons */}
                                                <button
                                                    // onClick={() => handleEdit(coupon)}
                                                    className="btn btn-ghost btn-sm text-blue-500 hover:text-blue-700 mr-2"
                                                    title="Edit Coupon"
                                                >
                                                    <FaEdit />
                                                </button>
                                                <button
                                                    // onClick={() => handleDelete(coupon._id, coupon.couponCode)}
                                                    className="btn btn-ghost btn-sm text-red-500 hover:text-red-700"
                                                    title="Delete Coupon"
                                                >
                                                    <FaTrash />
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>

            {/* Add Coupon Modal (DaisyUI Modal) */}
            {isModalOpen && (
                <dialog id="add_coupon_modal" className="modal modal-open" onMouseDown={(e) => {
                    // Close modal if clicking outside the modal content
                    if (e.target.classList.contains('modal')) {
                        setIsModalOpen(false);
                        reset(); // Reset form on close
                    }
                }}>
                    <div className="modal-box p-8 bg-white rounded-xl shadow-2xl relative">
                        <button
                            className="btn btn-sm btn-circle btn-ghost absolute right-4 top-4 text-gray-600 hover:text-red-500"
                            onClick={() => { setIsModalOpen(false); reset(); }}
                        >
                            ✕
                        </button>
                        <h3 className="font-bold text-3xl text-center text-orange-600 mb-6">Add New Coupon</h3>
                        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                            {/* Coupon Code */}
                            <div>
                                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="couponCode">
                                    Coupon Code
                                </label>
                                <input
                                    type="text"
                                    id="couponCode"
                                    placeholder="e.g., SUMMER20"
                                    className="input input-bordered w-full rounded-md focus:border-orange-500 focus:ring-orange-500"
                                    {...register('couponCode', { required: 'Coupon Code is required' })}
                                />
                                {errors.couponCode && <p className="text-red-600 text-xs mt-1">{errors.couponCode.message}</p>}
                            </div>

                            {/* Discount Percentage */}
                            <div>
                                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="discountPercentage">
                                    Discount Percentage (%)
                                </label>
                                <input
                                    type="number"
                                    id="discountPercentage"
                                    placeholder="e.g., 10 (for 10%)"
                                    step="0.01" // Allows decimal discounts
                                    min="0"
                                    max="100"
                                    className="input input-bordered w-full rounded-md focus:border-orange-500 focus:ring-orange-500"
                                    {...register('discountPercentage', {
                                        required: 'Discount Percentage is required',
                                        min: { value: 0, message: 'Must be at least 0' },
                                        max: { value: 100, message: 'Must be at most 100' },
                                        valueAsNumber: true // Converts input value to a number
                                    })}
                                />
                                {errors.discountPercentage && <p className="text-red-600 text-xs mt-1">{errors.discountPercentage.message}</p>}
                            </div>

                            {/* Coupon Description */}
                            <div>
                                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="couponDescription">
                                    Coupon Description
                                </label>
                                <textarea
                                    id="couponDescription"
                                    placeholder="A brief description of the coupon..."
                                    rows="3"
                                    className="textarea textarea-bordered w-full rounded-md focus:border-orange-500 focus:ring-orange-500"
                                    {...register('couponDescription', { required: 'Description is required' })}
                                ></textarea>
                                {errors.couponDescription && <p className="text-red-600 text-xs mt-1">{errors.couponDescription.message}</p>}
                            </div>

                            <div className="modal-action mt-6">
                                {/* If you want a cancel button inside the form */}
                                {/* <button type="button" onClick={() => {setIsModalOpen(false); reset();}} className="btn btn-ghost px-6">Cancel</button> */}
                                <button
                                    type="submit"
                                    className="btn w-full bg-orange-600 text-white hover:bg-orange-700 transition-colors duration-300 text-lg py-3 rounded-md shadow-md focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2"
                                >
                                    Add Coupon
                                </button>
                            </div>
                        </form>
                    </div>
                </dialog>
            )}
        </div>
    );
};

export default ManageCoupons;