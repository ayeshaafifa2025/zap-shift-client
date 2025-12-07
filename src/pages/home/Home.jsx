import React from 'react';
import Banner from './Banner';
import HowItWorks from './HowItWorks';
import OurServices from './OurServices';
import Brands from '../brands/Brands';
import Reviews from '../reviews/Reviews';


const reviewsPromise = fetch('/public/reviews.json')
.then(res=> res.json())


const Home = () => {
    return (
        <div>
          <Banner></Banner>
          <HowItWorks></HowItWorks>
          <OurServices></OurServices>
          <Brands></Brands>
          <Reviews reviewsPromise= {reviewsPromise}></Reviews>
            
        </div>
    );
};

export default Home;