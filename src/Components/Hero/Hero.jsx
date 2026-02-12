import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/pagination';
import './Hero.css';
import img1 from './images/header-1.jpg';
import img2 from './images/header-2.jpg';
import img3 from './images/header-3.jpg';
import img4 from './images/header-4.jpg';

const Hero = () => {
  const sliderImages = [img1, img2, img3, img4];

  return (
    <section className="hero">
      <div className="container">
        <div className="hero__container">
          <div className="hero__box">
            <h1 className="hero__title">
              FIND CLOTHES <br /> THAT MATCHES <br /> YOUR STYLE
            </h1>
            <p className="hero__text">
              Browse through our diverse range of meticulously crafted garments, designed 
              to bring out your individuality and cater to your sense of style.
            </p>
            <button className="hero__button">Shop Now</button>
            
            <ul className="hero__list">
              <li className="hero__item">
                <h3 className="stat__number">200+</h3>
                <p className="stat__desc">International Brands</p>
              </li>
              <div className="divider"></div>
              <li className="hero__item">
                <h3 className="stat__number">2,000+</h3>
                <p className="stat__desc">High-Quality Products</p>
              </li>
              <div className="divider"></div>
              <li className="hero__item">
                <h3 className="stat__number">30,000+</h3>
                <p className="stat__desc">Happy Customers</p>
              </li>
            </ul>
          </div>
          <div className="hero__box-one">
            <Swiper
              modules={[Autoplay, EffectFade, Pagination]}
              effect={'fade'} 
              autoplay={{ delay: 3000, disableOnInteraction: false }}
              pagination={{ clickable: true }}
              loop={true}
              className="hero__swiper"
            >
              {sliderImages.map((image, index) => (
                <SwiperSlide key={index}>
                  <img src={image} alt={`Slide ${index}`} className="hero__slider-img" />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;