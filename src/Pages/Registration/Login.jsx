import React from 'react';
import { useForm } from 'react-hook-form';
import useAuth from '../../Hooks/useAuth';
import { Link, useLocation, useNavigate } from 'react-router';
import SocialLogin from './SocialLogin';



const Login = () => {
    const { register, handleSubmit, formState: { errors } } = useForm();
    const location = useLocation();
    const from = location.state?.from || '/';
    const navigate = useNavigate();
    const {signinUser} = useAuth()
    const onSubmit = data => {
       signinUser(data.email,data.password)
        .then(result =>{
            console.log(result.user)
            navigate(from)
            
        }).catch(error => console.log(error))
    }
    return (
        <div>
            <form onSubmit={handleSubmit(onSubmit)}>
                <fieldset className="fieldset">
                    <label className="label">Email</label>
                    <input type="email" {...register('email')} className="input" placeholder="Email" />

                    <label className="label">Password</label>
                    <input type="password" {...register('password', { minLength: 6, required: true })} className="input" placeholder="Password" />
                    {
                        errors.password?.type === 'required' && (<p className='text-red-500'>Password is repuired</p>)
                    }
                    {
                        errors.password?.type === 'minLength' && (<p className='text-red-500'>Min Length should 6</p>)
                    }

                    <div><a className="link link-hover">Forgot password?</a></div>
                    <button className="btn btn-primary mt-4">Login</button>
                </fieldset>
                <p><small> Do not have any account?<Link  to="/register">Register</Link> </small></p>
                
            </form>
            <SocialLogin></SocialLogin>

        </div>
    );
};

export default Login;