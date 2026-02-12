import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCoverflow, Pagination, Autoplay, Navigation } from 'swiper/modules';
import { BsStarFill } from "react-icons/bs";
import { AiOutlineCheck } from "react-icons/ai";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import './Admin.css';

const Admin = () => {
    const reviews = [
        { id: 1, name: "Sarah M.", text: "I'm blown away by the quality and style of the clothes I received from Shop.co. From casual wear to elegant dresses, every piece has exceeded my expectations." },
        { id: 2, name: "Alex K.", text: "Finding clothes that align with my personal style used to be a challenge until I discovered Shop.co. The range of options they offer is truly remarkable." },
        { id: 3, name: "James L.", text: "As someone who's always on the lookout for unique fashion pieces, I'm thrilled to have stumbled upon Shop.co. The selection is always on-point." },
        { id: 4, name: "Mila H.", text: "The customer service and the delivery speed are just as impressive as the clothes themselves. Highly recommended for fashion lovers!" },
        { id: 5, name: "Robert D.", text: "The fit is perfect and the materials are premium. I've recommended this shop to all my friends and colleagues." },
    ];

    return (
        <section className="admin">
            <div className="container">
                <div className="admin__header">
                    <h2 className="admin__subtitle">OUR HAPPY CUSTOMERS</h2>
                    <div className="admin__nav">
                        <button className="nav-btn prev"><IoIosArrowBack /></button>
                        <button className="nav-btn next"><IoIosArrowForward /></button>
                    </div>
                </div>

                <Swiper
                    modules={[EffectCoverflow, Pagination, Autoplay, Navigation]}
                    effect={'coverflow'}
                    grabCursor={true}
                    centeredSlides={true}
                    loop={true}
                    slidesPerView={'auto'}
                    coverflowEffect={{
                        rotate: 30,
                        stretch: 0,
                        depth: 200,
                        modifier: 1,
                        slideShadows: true,
                    }}
                    navigation={{
                        nextEl: '.next',
                        prevEl: '.prev',
                    }}
                    autoplay={{ delay: 3000 }}
                    pagination={{ clickable: true, dynamicBullets: true }}
                    className="admin__swiper"
                >
                    {reviews.map((review) => (
                        <SwiperSlide key={review.id} className="admin__slide">
                            <div className="admin__card-3d">
                                <div className="admin__icon">
                                    {[...Array(5)].map((_, i) => <BsStarFill key={i} />)}
                                </div>
                                <div className="admin__user">
                                    <h3 className="admin__name">{review.name}</h3>
                                    <div className="check-badge"><AiOutlineCheck /></div>
                                </div>
                                <p className="admin__comment">"{review.text}"</p>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </section>
    );
};

export default Admin;