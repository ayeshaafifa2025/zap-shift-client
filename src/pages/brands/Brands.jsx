import React from 'react';
import 'swiper/css';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import casio from '../../assets/brands/casio.png'
import amazon from '../../assets/brands/amazon.png'
import moonstar from '../../assets/brands/moonstar.png'
import star from '../../assets/brands/star.png'
import startpeople from '../../assets/brands/start_people.png'
import randstand from '../../assets/brands/randstad.png'
import amazonVector from '../../assets/brands/amazon_vector.png'

const brandLogos = [
   casio,amazon,moonstar,star,startpeople,randstand,amazonVector
]
const Brands = () => {

    return (
       <Swiper 
       loop = {true}
       slidesPerView={4}
        centeredSlides={true}
        spaceBetween={30}
        grabCursor={true}
        modules ={[Autoplay]}
        autoplay={
            {
                delay: 1000,
                disableOnInteraction: false,
            }
        }
       
      
        className="mySwiper"
       >
        {
            brandLogos.map((logo,index) => <SwiperSlide key={index}><img src={logo} alt="" /></SwiperSlide> )
        }


      
      
       
       </Swiper>
    );
};

export default Brands;