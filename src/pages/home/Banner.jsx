import React from 'react';
import { Carousel } from 'react-responsive-carousel';
import "react-responsive-carousel/lib/styles/carousel.min.css";
import banner1 from '../../assets/banner/banner1.png'
import banner2 from '../../assets/banner/banner2.png'
import banner3 from '../../assets/banner/banner3.png'


const Banner = () => {
    return (
        <div className='mb-10'>
             <Carousel
            //   autoPlay={true}
            // infiniteLoop={true}
             >
                <div className='relative '>
                    <img src={banner1} />
                    <section className='absolute top-100 left-20'>
                        <p className='text-xs text-gray-700 mb-5'>
                          enjoy fast reliable personal delivery with real time tracking and zero hassle, From personal <br /> packages to business shipments we deliver on time every time.
                        </p>
                        <div className='flex gap-5 relative'>
                            <button className='bg-[#CAEB66] rounded-full px-3 py-2'>
                                 Track Your Parcel
                            </button>
                            <button className='btn btn-outline rounded-2xl px-3 py-2'>
                                Be A Rider
                            </button>
                        </div>
                       
                    </section>
                   
                </div>
                <div className='relative'>
                    <img src={banner2} />
                    <section className='absolute top-100 left-20'>
                        <p className='text-xs text-gray-700 mb-5'>
                          enjoy fast reliable personal delivery with real time tracking and zero hassle, From personal <br /> packages to business shipments we deliver on time every time.
                        </p>
                        <div className='flex gap-5 relative'>
                            <button className='bg-[#CAEB66] rounded-full px-3 py-2'>
                                 Track Your Parcel
                            </button>
                            <button className='btn btn-outline rounded-2xl px-3 py-2'>
                                Be A Rider
                            </button>
                        </div>
                       
                    </section>
                  
                </div>
                <div className='relative'>
                    <img src={banner3} />
                    <section className='absolute top-100 left-20'>
                        <p className='text-xs text-gray-700 mb-5'>
                          enjoy fast reliable personal delivery with real time tracking and zero hassle, From personal <br /> packages to business shipments we deliver on time every time.
                        </p>
                        <div className='flex gap-5 relative'>
                            <button className='bg-[#CAEB66] rounded-full px-3 py-2'>
                                 Track Your Parcel
                            </button>
                            <button className='btn btn-outline rounded-2xl px-3 py-2'>
                                Be A Rider
                            </button>
                        </div>
                       
                    </section>
                   
                </div>
            </Carousel>
            
        </div>
    );
};

export default Banner;