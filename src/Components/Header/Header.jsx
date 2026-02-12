import React, { useState } from 'react';
import './Header.css';
import { IoCartOutline, IoPersonOutline, IoSearchOutline, IoCloseOutline, IoMenuOutline } from "react-icons/io5";
import headerimg1 from './images/logo.png';

const Header = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      <header className="header">
        <div className="container">
          <div className="header__container">
            <div className="header__left">
              <button className="burger-menu" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                <IoMenuOutline />
              </button>
              <img className='header__logo' src={headerimg1} alt="Logo" />
            </div>

            <nav className={`header__nav ${isMenuOpen ? 'active' : ''}`}>
              <button className="mobile-close" onClick={() => setIsMenuOpen(false)}>
                <IoCloseOutline />
              </button>
              <ul className='header__list'>
                <li className='header__item'><a className='header__link' href="#">Shop</a></li>
                <li className='header__item'><a className='header__link' href="#">On Sale</a></li>
                <li className='header__item'><a className='header__link' href="#">New Arrivals</a></li>
                <li className='header__item'><a className='header__link' href="#">Brands</a></li>
              </ul>
            </nav>

            <div className="header__search">
              <IoSearchOutline className="search-icon" />
              <input className='header__input' type="text" placeholder='Search for products...' />
            </div>

            <div className="header__icons">
              <button className="icon-btn"><IoCartOutline /></button>
              <button className="icon-btn" onClick={() => setIsModalOpen(true)}>
                <IoPersonOutline />
              </button>
            </div>
          </div>
        </div>
      </header>
      {isMenuOpen && <div className="menu-overlay" onClick={() => setIsMenuOpen(false)}></div>}

      {isModalOpen && (
        <div className="modal-overlay" onClick={() => setIsModalOpen(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setIsModalOpen(false)}>
              <IoCloseOutline />
            </button>
            <h2>Ro'yxatdan o'tish</h2>
            <form className="modal-form">
              <input type="text" placeholder="Ismingiz" />
              <input type="email" placeholder="Email" />
              <input type="password" placeholder="Parol" />
              <button type="submit" className="modal-btn">Yuborish</button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;