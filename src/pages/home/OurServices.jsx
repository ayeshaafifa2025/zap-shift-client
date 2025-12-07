import React from 'react';
import serviceImg from '../../assets/service.png'

const OurServices = () => {
    const cardData = [
  {
    title: " Booking pick and drop Tiffany ",

  },
  {
    title: " Cash on delivery",

  },
  {
    title: " Delivery hub",
 
  },
  {
    title: " Booking SME and corporate",
   
  },
  {
    title: " Booking SME and corporate",
   
  },
  {
    title: " Booking SME and corporate",
   
  }]
    return (
        <div className='bg-[#03373D] px-5 py-10'>
            <h1 className='text-white mb-5 text-xl text-center '> Our services </h1>
            <p className='text-xs mb-5 text-white text-center'> Enjoy fast reliable personal delivery with real time tracking and zero hassle from personal packages to <br /> business shipment deliver on time every time </p>
            <div className='flex gap-4 justify-between items-center'> 
              {cardData.map((item, i) => (
                <div key={i} className='card-body  shadow rounded-3xl bg-white  hover:hover:bg-[#CAEB66] transition-transform duration-300'>
                  <div>
                    <img src={serviceImg} alt="" className='mb-5 '/>
                    <h1 className='mb-5'>{item.title}</h1>
                    <p> From personal packages to <br /> business shipments we deliver <br />on time every time </p>
                  </div>
                </div>
              ))}
            </div>

        </div>
    );
};

export default OurServices;