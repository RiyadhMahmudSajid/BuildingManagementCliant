import React from 'react';
import { useForm } from 'react-hook-form';
import useAuth from '../../Hooks/useAuth';
import { Link, useLocation, useNavigate } from 'react-router'; // Changed to react-router-dom for Link, useLocation, useNavigate
import SocialLogin from './SocialLogin'; // Assuming SocialLogin also gets a modern design

const Login = () => {
    const { register, handleSubmit, formState: { errors } } = useForm();
    const location = useLocation();
    const from = location.state?.from?.pathname || '/'; // Correctly get pathname from state
    const navigate = useNavigate();
    const { signinUser } = useAuth(); // Assuming signinUser handles actual login via Firebase/backend

    const onSubmit = async data => {
        try {
            await signinUser(data.email, data.password);
            // console.log(result.user); // You can log user if needed
            navigate(from, { replace: true }); // Use replace: true to prevent going back to login page
        } catch (error) {
            console.error('Login error:', error);
            // Show a SweetAlert2 error for better UX
            let errorMessage = "An unexpected error occurred. Please try again.";
            if (error.code === "auth/user-not-found") {
                errorMessage = "No user found with this email.";
            } else if (error.code === "auth/wrong-password") {
                errorMessage = "Incorrect password. Please try again.";
            } else if (error.code === "auth/invalid-email") {
                errorMessage = "Invalid email address format.";
            } else if (error.message) {
                // Try to use Firebase's more user-friendly message
                errorMessage = error.message.includes('email') ? 'Invalid email or password.' : error.message;
            }

            Swal.fire({
                icon: 'error',
                title: 'Login Failed',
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
                    <h2 className="text-3xl font-extrabold mb-2">Welcome Back!</h2>
                    <p className="text-lg opacity-90">Login to your account</p>
                </div>

                {/* Login Form */}
                <form onSubmit={handleSubmit(onSubmit)} className="p-8 space-y-6">
                    {/* Email Input */}
                    <div>
                        <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
                        <input
                            type="email"
                            id="email"
                            {...register('email', { required: 'Email is required' })}
                            className="input input-bordered w-full rounded-md focus:border-orange-500 focus:ring-orange-500 transition-all duration-200"
                            placeholder="your.email@example.com"
                        />
                        {errors.email && <p className="text-red-600 text-sm mt-1">{errors.email.message}</p>}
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
                                }
                            })}
                            className="input input-bordered w-full rounded-md focus:border-orange-500 focus:ring-orange-500 transition-all duration-200"
                            placeholder="••••••••"
                        />
                        {errors.password && <p className="text-red-600 text-sm mt-1">{errors.password.message}</p>}
                    </div>

                    {/* Forgot Password Link */}
                    <div className="text-right">
                        <Link to="/forgot-password" className="text-sm font-medium text-orange-600 hover:text-orange-700 hover:underline transition-colors duration-200">
                            Forgot password?
                        </Link>
                    </div>

                    {/* Login Button */}
                    <button
                        type="submit"
                        className="w-full bg-orange-600 text-white font-bold py-3 rounded-lg shadow-lg hover:bg-orange-700 transition-all duration-300 transform hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2"
                    >
                        Login
                    </button>
                </form>

                {/* Social Login and Register Link */}
                <div className="px-8 pb-8 pt-4 text-center">
                    <div className="divider text-gray-400 text-sm mb-6">OR</div>
                    <SocialLogin /> {/* Your SocialLogin component */}

                    <p className="text-sm text-gray-600 mt-6">
                        Don't have an account?{' '}
                        <Link to="/register" className="font-bold text-orange-600 hover:text-orange-700 hover:underline transition-colors duration-200">
                            Register Now
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Login;