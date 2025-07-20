import React from 'react';
import { useQuery } from '@tanstack/react-query';
import useAxiosSecure from '../../Hooks/useAxiosSecure';
import { format } from 'date-fns';

const Announcements = () => {
    const axiosSecure = useAxiosSecure();

    const { data: announcements = [], isLoading, error } = useQuery({
        queryKey: ['announcements'],
        queryFn: async () => {
            const res = await axiosSecure.get('/announcements');
            return res.data;
        }
    });

    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-orange-50">
                <span className="loading loading-spinner loading-lg text-orange-600"></span>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-orange-50 text-red-700">
                <p className="text-lg font-semibold">Error loading announcements: {error.message}</p>
                <p className="text-md">Please try again later.</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-orange-50 p-6">
            <h1 className="text-4xl font-extrabold text-center text-orange-800 mb-10 mt-5">
                Community Announcements
            </h1>

            {announcements.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-64 bg-white rounded-lg shadow-md">
                    <p className="text-xl text-gray-600">No announcements available at the moment.</p>
                    <p className="text-md text-gray-500">Please check back later for updates.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {announcements.map((announcement) => (
                        <div
                            key={announcement._id}
                            className="bg-white rounded-lg shadow-lg p-6 flex flex-col justify-between hover:shadow-xl transition duration-300"
                        >
                            <div>
                                <h3 className="text-2xl font-bold text-orange-700 mb-3">
                                    {announcement.title || 'Untitled'}
                                </h3>
                                <p className="text-gray-700 leading-relaxed mb-3">
                                    <strong>Description:</strong> {announcement.description || 'No description provided.'}
                                </p>
                                <p className="text-gray-600 text-sm mb-1">
                                    <strong>Author:</strong> {announcement.authorName || 'Anonymous'}
                                </p>
                                <p className="text-gray-600 text-sm mb-4">
                                    <strong>Email:</strong> {announcement.authorEmail || 'N/A'}
                                </p>
                            </div>
                            <div className="text-sm text-gray-500 border-t pt-3">
                                <p>
                                    <strong>Date:</strong>{' '}
                                    {announcement.date
                                        ? format(new Date(announcement.date), 'MMMM dd, yyyy - hh:mm a')
                                        : 'N/A'}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Announcements;
