import React from 'react';
import { useForm } from 'react-hook-form';
import Swal from 'sweetalert2';
import useAxiosSecure from '../../Hooks/useAxiosSecure'; // আপনার axiosSecure হুক ইম্পোর্ট করুন
import useAuth from '../../Hooks/useAuth'; // যদি ঘোষক কে তা সেভ করতে চান

const PostAnnouncement = () => {
    const { register, handleSubmit, reset, formState: { errors } } = useForm();
    const axiosSecure = useAxiosSecure();
    const { user } = useAuth(); // বর্তমান লগইন করা ইউজারের ডেটা নিতে

    const onSubmit = async (data) => {
        const announcementData = {
            title: data.title,
            description: data.description,
            authorEmail: user?.email, // কে ঘোষণা করছে তার ইমেল (ঐচ্ছিক)
            authorName: user?.displayName, // কে ঘোষণা করছে তার নাম (ঐচ্ছিক)
            date: new Date().toISOString(), // ঘোষণার তারিখ
        };

        try {
            const res = await axiosSecure.post('/announcements', announcementData); // আপনার সার্ভারে /announcements এন্ডপয়েন্ট তৈরি করতে হবে
            console.log('Announcement posted:', res.data);

            if (res.data.insertedId) {
                Swal.fire({
                    icon: 'success',
                    title: 'Announcement Posted!',
                    text: 'Your announcement has been successfully posted.',
                    showConfirmButton: false,
                    timer: 2000
                });
                reset(); // ফর্ম রিসেট করুন
            } else {
                Swal.fire({
                    icon: 'error',
                    title: 'Failed to Post',
                    text: 'There was an issue posting your announcement. Please try again.',
                });
            }
        } catch (error) {
            console.error('Error posting announcement:', error);
            Swal.fire({
                icon: 'error',
                title: 'Error',
                text: 'Could not connect to the server or an unexpected error occurred.',
            });
        }
    };

    return (
        <div className="min-h-screen bg-orange-50 flex items-center justify-center p-4">
            <div className="max-w-xl w-full bg-white rounded-lg shadow-xl overflow-hidden transform transition-all duration-300 hover:scale-[1.01]">
                {/* Header */}
                <div className="bg-gradient-to-r from-orange-500 to-amber-600 p-6 text-white text-center">
                    <h2 className="text-3xl font-extrabold mb-2">Create New Announcement</h2>
                    <p className="text-lg opacity-90">Share important updates with your community.</p>
                </div>

                {/* Form Body */}
                <form onSubmit={handleSubmit(onSubmit)} className="p-8 space-y-6">
                    {/* Title Input */}
                    <div>
                        <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
                            Announcement Title
                        </label>
                        <input
                            type="text"
                            id="title"
                            {...register('title', { required: 'Title is required' })}
                            placeholder="e.g., Important Maintenance Notice"
                            className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-orange-500 focus:border-orange-500 transition duration-200"
                        />
                        {errors.title && (
                            <p className="text-red-600 text-sm mt-1">{errors.title.message}</p>
                        )}
                    </div>

                    {/* Description Textarea */}
                    <div>
                        <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
                            Description
                        </label>
                        <textarea
                            id="description"
                            {...register('description', { required: 'Description is required' })}
                            rows="6"
                            placeholder="Provide a detailed description of your announcement here..."
                            className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-orange-500 focus:border-orange-500 transition duration-200 resize-y"
                        ></textarea>
                        {errors.description && (
                            <p className="text-red-600 text-sm mt-1">{errors.description.message}</p>
                        )}
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        className="w-full bg-orange-600 text-white font-semibold py-3 rounded-md shadow-lg hover:bg-orange-700 transition duration-300 transform hover:scale-[1.01] focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2"
                    >
                        Post Announcement
                    </button>
                </form>
            </div>
        </div>
    );
};

export default PostAnnouncement;