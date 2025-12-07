import React from 'react';
import bookingImg from '../../assets/bookingIcon.png'

const HowItWorks = () => {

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
   
  }
];
    return (
       

        <div className='flex mb-10 gap-4 justify-between items-center'> 
  {cardData.map((item, i) => (
    <div key={i} className='card-body shadow rounded-3xl  hover:scale-105 transition-transform duration-300'>
      <div>
        <img src={bookingImg} alt="" className='mb-5 '/>
        <h1 className='mb-5'>{item.title}</h1>
        <p> From personal packages to <br /> business shipments we deliver <br />on time every time </p>
      </div>
    </div>
  ))}
</div>

    );
};

export default HowItWorks;