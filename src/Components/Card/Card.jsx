import React, { useState } from 'react'
import './Card.css'
import { FaStar, FaRegStar } from "react-icons/fa6";
import cardimg1 from './images/card-1.png'
import cardimg2 from './images/card-2.png'
import cardimg3 from './images/card-3.png'
import cardimg4 from './images/card-4.png'
import cardimg5 from './images/card-5.png'
import cardimg6 from './images/card-6.png'
import cardimg7 from './images/card-7.png'
import cardimg8 from './images/card-8.png'

const Card = () => {
    const initialProducts = [
        { id: 1, img: cardimg1, title: "T-SHIRT WITH TAPE DETAILS", price: 120, oldPrice: 260, rating: 4.5, count: 0 },
        { id: 2, img: cardimg2, title: "SKINNY FIT JEANS", price: 240, oldPrice: 280, rating: 3.5, count: 0 },
        { id: 3, img: cardimg3, title: "CHECKERED SHIRT", price: 20, oldPrice: 35, rating: 4.5, count: 0 },
        { id: 4, img: cardimg4, title: "SLEEVE STRIPED T-SHIRT", price: 220, oldPrice: 260, rating: 4.5, count: 0 },
        { id: 5, img: cardimg5, title: "VERTICAL STRIPED SHIRT", price: 212, oldPrice: 232, rating: 5.0, count: 0 },
        { id: 6, img: cardimg6, title: "COURAGE GRAPHIC T-SHIRT", price: 145, oldPrice: 165, rating: 4.0, count: 0 },
        { id: 7, img: cardimg7, title: "LOOSE FIT BERMUDA SHORTS", price: 80, oldPrice: 90, rating: 3.0, count: 0 },
        { id: 8, img: cardimg8, title: "FADED SKINNY JEANS", price: 210, oldPrice: 230, rating: 4.5, count: 0 },
    ];

    const [products, setProducts] = useState(initialProducts);
    const handleCounter = (id, action) => {
        setProducts(products.map(item => {
            if (item.id === id) {
                if (action === 'plus') return { ...item, count: item.count + 1 };
                if (action === 'minus' && item.count > 0) return { ...item, count: item.count - 1 };
                if (action === 'reset') return { ...item, count: 0 };
            }
            return item;
        }));
    };

    return (
        <div className="card">
            <div className="container">
                <h1 className='card__sutitle'>NEW ARRIVALS</h1>
                <div className="card__grid">
                    {products.map((item) => (
                        <div key={item.id} className="card__item">
                            <div className="card__img-box">
                                <img src={item.img} alt={item.title} />
                            </div>
                            <h2 className='card__title'>{item.title}</h2>
                            <div className="card__icons">
                                <FaStar className='card__icon' />
                                <FaStar className='card__icon' />
                                <FaStar className='card__icon' />
                                <FaRegStar className='card__icon' />
                                <p className='card__text'>{item.rating}/5</p>
                            </div>
                            <div className="card__price">
                                <span className='card__price--new'>${item.price}</span>
                                <span className='card__price--old'>${item.oldPrice}</span>
                            </div>
                            <div className="card__count">
                                <button onClick={() => handleCounter(item.id, 'minus')} className='card__btn'>-</button>
                                <span className="card__num">{item.count}</span>
                                <button onClick={() => handleCounter(item.id, 'plus')} className='card__btn'>+</button>
                            </div>
                            
                            <button className='card__button' onClick={() => handleCounter(item.id, 'reset')}>
                                Add to Cart
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default Card