import React from 'react';
import { useForm } from 'react-hook-form';
import useAuth from '../../Hooks/useAuth';

import SocialLogin from './SocialLogin';
import useAxios from '../../Hooks/useAxios';

const Register = () => {
  const { register, handleSubmit, formState: { errors } } = useForm()
  const { createUser, updateUserProfile } = useAuth();
const axiosInstance = useAxios()
  const onSubmit = data => {
    console.log(data)
    createUser(data.email, data.password)
      .then(result => {
        console.log(result.user)
        const userProfile = {
          displayName: data.name,
          photoURL: data.photo
        }
        updateUserProfile(userProfile)
          .then( async() => {
            const userInfo = {
              name: data.name,
              email: data.email,
              photo: data.photo,
              role: "user", // default role
              created_at: new Date().toISOString(),
              last_login: new Date().toISOString()
            };
            const res = await axiosInstance.post('/users', userInfo);
            console.log('User saved to DB:', res.data);
          })
          .catch(() => {

          })
      }).catch(error => {
        console.log(error)
      })
  }

  // const handleImageUpload = async (e) => {
  //   const image = e.target.files[0];
  //   console.log(image)
  //   const formData = new FormData()
  //   formData.append('image', image)
  //   const imageUploadUrl = `https://api.imgbb.com/1/upload?key=${import.meta.env.VITE_image_upload_key}`
  //   const res = await axios.post(imageUploadUrl, formData)
  //   setProfilePic(res.data.data.url)
  // }
  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100 px-4">
      <div className="bg-white shadow-md rounded-lg p-8 w-full max-w-md">
        <h2 className="text-2xl font-bold text-orange-600 text-center mb-6">
          Create an Account
        </h2>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

          {/* Name */}
          <div>
            <input
              type="text"
              {...register('name', { required: 'Name is required' })}
              placeholder="Full Name"
              className="input input-bordered w-full"
            />
            {errors.name && (
              <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
            )}
          </div>

          {/* Email */}
          <div>
            <input
              type="email"
              {...register('email', { required: 'Email is required' })}
              placeholder="Email"
              className="input input-bordered w-full"
            />
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
            )}
          </div>

          {/* Photo URL */}
          <div>
            <input

              type="text"

              {...register('photo')}

              placeholder="Photo URL (optional)"
              className="input input-bordered w-full"
            />
          </div>

          {/* Password */}
          <div>
            <input
              type="password"
              {...register('password', {
                required: 'Password is required',
                pattern: {
                  value: /^(?=.*[a-z])(?=.*[A-Z]).{6,}$/,
                  message:
                    'Must have 6+ characters, one uppercase and one lowercase letter',
                },
              })}
              placeholder="Password"
              className="input input-bordered w-full"
            />
            {errors.password && (
              <p className="text-red-500 text-sm mt-1">
                {errors.password.message}
              </p>
            )}
          </div>



          {/* Submit */}
          <button
            type="submit"
            className="btn w-full bg-orange-600 text-white hover:bg-orange-700"
          >
            Register
          </button>
        </form>
        <SocialLogin></SocialLogin>
      </div>
    </div>
  );
};

export default Register;