import React, { useContext, useState } from 'react';
import axios from 'axios';
import { assets } from '../assets/assets';
import { useNavigate } from 'react-router-dom';
import { AppContent } from '../Context/AppContext.jsx';
import { toast } from 'react-toastify';

const Login = () => {

    const navigate = useNavigate();

    // Access global context
    const { backendUrl, setIsLoggedin , getUserData } = useContext(AppContent);

    // SignUp / Login toggle
    const [State, setState] = useState('Sign Up');

    // form fields
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    // Submit form
    const onSubmitHandler = async (e) => {
        e.preventDefault();

        try {
            axios.defaults.withCredentials = true;

            // --------------------
            // SIGN UP
            // --------------------
            if (State === 'Sign Up') {
                const { data } = await axios.post(
                    backendUrl + '/api/auth/register',
                    { name, email, password }
                );

                if (data.success) {
                    setIsLoggedin(true);
                    getUserData()
                    navigate('/');
                } else {
                    toast.error(data.message);
                }
            }

            // --------------------
            // LOGIN
            // --------------------
            else {
                const { data } = await axios.post(
                    backendUrl + '/api/auth/login',
                    { email, password } , { withCredentials: true }
                );

                if (data.success) {
                    setIsLoggedin(true);
                    getUserData();
                    navigate('/');
                } else {
                    toast.error(data.message);
                }
            }

        } catch (error) {
            toast.error(error.message);
        }
    };


    return (
        <div className='flex items-center justify-center min-h-screen px-4 py-8 sm:px-6 
        bg-gray-50 dark:bg-gray-900 transition-colors duration-500'>

            {/* Logo */}
            <img
                onClick={() => navigate('/')}
                src={assets.logo}
                alt="Logo"
                className='absolute left-5 sm:left-10 top-5 w-24 sm:w-28 cursor-pointer 
                shadow-lg rounded-md'
            />

            {/* Card */}
            <div className='w-full max-w-sm p-8 space-y-6 bg-white dark:bg-gray-800 
            shadow-2xl rounded-xl transition-all duration-500 transform hover:scale-[1.02]'>

                <div className='text-center'>
                    <h2 className='text-3xl font-extrabold text-gray-900 dark:text-white'>
                        {State === 'Sign Up' ? 'Create Your Account' : 'Welcome Back!'}
                    </h2>
                    <p className='mt-2 text-sm text-gray-600 dark:text-gray-400'>
                        {State === 'Sign Up' ? 'Start your journey with us.' : 'Sign in to continue.'}
                    </p>
                </div>

                {/* FORM */}
                <form onSubmit={onSubmitHandler} className='space-y-4'>

                    {/* Name only in Sign Up */}
                    {State === 'Sign Up' && (
                        <div className='relative'>
                            <img src={assets.person_icon} alt="Name Icon"
                                className='absolute left-3 top-3 w-5 h-5 text-gray-400 dark:text-gray-500' />
                            <input
                                name='name'
                                onChange={e => setName(e.target.value)}
                                value={name}
                                type="text"
                                placeholder='Full Name'
                                required
                                className='w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 
                                rounded-lg focus:ring-purple-500 focus:border-purple-500 
                                dark:bg-gray-700 dark:text-white placeholder-gray-500 
                                dark:placeholder-gray-400 transition duration-300'
                            />
                        </div>
                    )}

                    {/* Email */}
                    <div className='relative'>
                        <img src={assets.mail_icon} alt="Email Icon"
                            className='absolute left-3 top-3 w-5 h-5 text-gray-400 dark:text-gray-500' />
                        <input
                            name='email'
                            onChange={e => setEmail(e.target.value)}
                            value={email}
                            type="email"
                            placeholder='Email Address'
                            required
                            className='w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 
                            rounded-lg focus:ring-purple-500 focus:border-purple-500 
                            dark:bg-gray-700 dark:text-white placeholder-gray-500 
                            dark:placeholder-gray-400 transition duration-300'
                        />
                    </div>

                    {/* Password */}
                    <div className='relative'>
                        <img src={assets.lock_icon} alt="Password Icon"
                            className='absolute left-3 top-3 w-5 h-5 text-gray-400 dark:text-gray-500' />
                        <input
                            name='password'
                            onChange={e => setPassword(e.target.value)}
                            value={password}
                            type="password"
                            placeholder='Password'
                            required
                            className='w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 
                            rounded-lg focus:ring-purple-500 focus:border-purple-500 
                            dark:bg-gray-700 dark:text-white placeholder-gray-500 
                            dark:placeholder-gray-400 transition duration-300'
                        />
                    </div>

                    <p
                        onClick={() => navigate('/reset-password')}
                        className='text-right text-sm text-purple-600 dark:text-purple-400 cursor-pointer hover:underline'
                    >
                        Forgot Password?
                    </p>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        className='w-full py-3 mt-6 bg-purple-600 hover:bg-purple-700 
                        text-white font-semibold rounded-lg shadow-lg 
                        transition duration-300 ease-in-out transform hover:scale-[1.01] 
                        focus:outline-none focus:ring-4 focus:ring-purple-300 dark:focus:ring-purple-800'
                    >
                        {State === 'Sign Up' ? 'Sign Up' : 'Log In'}
                    </button>
                </form>

                {/* Toggle SignUp / Login */}
                <p className='text-sm text-center text-gray-600 dark:text-gray-400'>
                    {State === 'Sign Up' ? 'Already have an account?' : 'New to our platform?'}
                    <span
                        onClick={() => setState(State === 'Login' ? 'Sign Up' : 'Login')}
                        className='ml-2 font-medium text-purple-600 hover:text-purple-500 
                        dark:text-purple-400 dark:hover:text-purple-300 cursor-pointer transition duration-200'
                    >
                        {State === 'Sign Up' ? 'Log In here' : 'Create an Account'}
                    </span>
                </p>
            </div>
        </div>
    );
};

export default Login;
