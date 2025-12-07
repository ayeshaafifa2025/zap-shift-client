import React from 'react';
import Logo from '../components/logo/Logo';
import { Outlet } from 'react-router';
import authimage from '../assets/authImage.png'

const AuthLayout = () => {
    return (
        <div className='max-w-7xl mx-auto'>
            <Logo></Logo>
            <section className='flex'>
            <div className='flex-1'>
 <Outlet></Outlet>
            </div>
            <div>
                <img src={authimage} alt="" />
            </div>
            </section>
           
            
        </div>
    );
};

export default AuthLayout;