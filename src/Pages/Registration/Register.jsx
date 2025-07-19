import React from 'react';
import { useForm } from 'react-hook-form';

import { Link, useNavigate } from 'react-router'; // Ensure Link and useNavigate are from react-router-dom
import SocialLogin from './SocialLogin';
 // For saving user data to DB
import Swal from 'sweetalert2'; // For notifications
import useAuth from '../../Hooks/useAuth';
import useAxiosSecure from '../../Hooks/useAxiosSecure';

const Register = () => {
    const { register, handleSubmit, formState: { errors } } = useForm();
    const { createUser, updateUserProfile } = useAuth();
    const axiosInstance = useAxiosSecure(); // Renamed useAxios to axiosInstance to avoid confusion with the method
    const navigate = useNavigate();

    const onSubmit = async data => {
        try {
            // 1. Create user in Firebase Auth
            const result = await createUser(data.email, data.password);
            console.log('Firebase user created:', result.user);

            // 2. Update user profile (display name, photo URL)
            const userProfile = {
                displayName: data.name,
                photoURL: data.photo || 'https://i.ibb.co/VtW2116/default-profile.png' // Use a default image if photo is not provided
            };
            await updateUserProfile(userProfile);
            console.log('User profile updated.');

            // 3. Save user info to your backend database
            const userInfo = {
                name: data.name,
                email: data.email,
                photo: data.photo || 'https://i.ibb.co/VtW2116/default-profile.png', // Ensure photo is saved to DB
                role: "member", // Default role for new registrations
                created_at: new Date().toISOString(),
                last_login: new Date().toISOString() // Or set to null and update on first actual login
            };
            const res = await axiosInstance.post('/users', userInfo);
            console.log('User saved to DB:', res.data);

            if (res.data.insertedId || res.data.message === 'User already exists, updated info.') { // Adjust based on your backend response for existing users
                Swal.fire({
                    icon: 'success',
                    title: 'Registration Successful!',
                    text: 'Your account has been created successfully.',
                    customClass: {
                        confirmButton: 'bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded',
                    },
                    buttonsStyling: false,
                }).then(() => {
                    navigate('/login'); // Redirect to login page after successful registration
                });
            } else {
                Swal.fire('Error', 'Failed to save user data to database.', 'error');
            }

        } catch (error) {
            console.error('Registration error:', error);
            let errorMessage = "An unexpected error occurred. Please try again.";
            if (error.code === "auth/email-already-in-use") {
                errorMessage = "This email address is already in use. Please use a different email or log in.";
            } else if (error.code === "auth/weak-password") {
                errorMessage = "Password is too weak. Please choose a stronger password.";
            } else if (error.code === "auth/invalid-email") {
                errorMessage = "Invalid email address format.";
            } else if (error.message) {
                 errorMessage = error.message; // Use Firebase's error message directly
            }

            Swal.fire({
                icon: 'error',
                title: 'Registration Failed',
                text: errorMessage,
                customClass: {
                    confirmButton: 'bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded',
                },
                buttonsStyling: false,
            });
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50 flex items-center justify-center p-4">
            <div className="max-w-md w-full bg-white rounded-xl shadow-2xl overflow-hidden transform transition-all duration-300 hover:scale-[1.01]">
                {/* Header Section */}
                <div className="bg-gradient-to-r from-orange-500 to-red-600 p-8 text-white text-center">
                    <h2 className="text-3xl font-extrabold mb-2">Create Your Account</h2>
                    <p className="text-lg opacity-90">Join our community today!</p>
                </div>

                {/* Registration Form */}
                <form onSubmit={handleSubmit(onSubmit)} className="p-8 space-y-6">
                    {/* Name Input */}
                    <div>
                        <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">Full Name</label>
                        <input
                            type="text"
                            id="name"
                            {...register('name', { required: 'Name is required' })}
                            placeholder="e.g., John Doe"
                            className="input input-bordered w-full rounded-md focus:border-orange-500 focus:ring-orange-500 transition-all duration-200"
                        />
                        {errors.name && (
                            <p className="text-red-600 text-sm mt-1">{errors.name.message}</p>
                        )}
                    </div>

                    {/* Email Input */}
                    <div>
                        <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
                        <input
                            type="email"
                            id="email"
                            {...register('email', { required: 'Email is required' })}
                            placeholder="your.email@example.com"
                            className="input input-bordered w-full rounded-md focus:border-orange-500 focus:ring-orange-500 transition-all duration-200"
                        />
                        {errors.email && (
                            <p className="text-red-600 text-sm mt-1">{errors.email.message}</p>
                        )}
                    </div>

                    {/* Photo URL Input */}
                    <div>
                        <label htmlFor="photo" className="block text-sm font-semibold text-gray-700 mb-2">Profile Photo URL (Optional)</label>
                        <input
                            type="text"
                            id="photo"
                            {...register('photo')} // No required validation for optional field
                            placeholder="https://example.com/your-photo.jpg"
                            className="input input-bordered w-full rounded-md focus:border-orange-500 focus:ring-orange-500 transition-all duration-200"
                        />
                    </div>

                    {/* Password Input */}
                    <div>
                        <label htmlFor="password" className="block text-sm font-semibold text-gray-700 mb-2">Password</label>
                        <input
                            type="password"
                            id="password"
                            {...register('password', {
                                required: 'Password is required',
                                minLength: {
                                    value: 6,
                                    message: 'Password must be at least 6 characters long'
                                },
                                pattern: {
                                    value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,}$/, // Added digit and special character requirement
                                    message:
                                        'Password must include at least one uppercase letter, one lowercase letter, one number, and one special character (min 6 characters)',
                                },
                            })}
                            placeholder="••••••••"
                            className="input input-bordered w-full rounded-md focus:border-orange-500 focus:ring-orange-500 transition-all duration-200"
                        />
                        {errors.password && (
                            <p className="text-red-600 text-sm mt-1">
                                {errors.password.message}
                            </p>
                        )}
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        className="w-full bg-orange-600 text-white font-bold py-3 rounded-lg shadow-lg hover:bg-orange-700 transition-all duration-300 transform hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2"
                    >
                        Register Account
                    </button>
                </form>

                {/* Social Login and Login Link */}
                <div className="px-8 pb-8 pt-4 text-center">
                    <div className="divider text-gray-400 text-sm mb-6">OR</div>
                    <SocialLogin /> {/* Your SocialLogin component */}

                    <p className="text-sm text-gray-600 mt-6">
                        Already have an account?{' '}
                        <Link to="/login" className="font-bold text-orange-600 hover:text-orange-700 hover:underline transition-colors duration-200">
                            Login Now
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Register;