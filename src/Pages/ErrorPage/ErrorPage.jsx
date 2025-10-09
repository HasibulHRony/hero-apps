import React from 'react';
import error404 from '../../assets/error-404.png'
import { Link } from 'react-router';
const ErrorPage = () => {
    return (
        <div className='flex flex-col justify-center itc mt-20'>
            <img src={error404} className='w-64 h-48 m-auto'/>
            <h1 className='text-4xl text-center font-semibold'>404 Error</h1>
            <p className='text-sm text-center text-gray-500 mb-2'>The Page You are finding is unavailable</p>
            <div className='flex items-center justify-center'>
                <button className='btn bg-linear-to-r from-[#632EE3] to-[#9F62F2] text-xl text-white p-2'><Link to={'/home'}>Go Home</Link></button>
            </div>
             
        </div>
    );
};

export default ErrorPage;