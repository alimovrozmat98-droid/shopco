import React from 'react';
import './Footer.css';
import { FaTwitter, FaFacebookF, FaInstagram, FaGithub } from "react-icons/fa";
import visa from './images/visa.png';
import mastercard from './images/mastercard.png';
import paypal from './images/paypal.png';
import applepay from './images/applepay.png';
import googlepay from './images/googlepay.png';

const Footer = () => {
    const footerLinks = {
        company: [
            { name: "About", url: "https://www.youtube.com/watch?v=0pLAtS_IpxA" },
            { name: "Features", url: "https://www.youtube.com/watch?v=Xp0N1f868X0" },
            { name: "Works", url: "https://www.youtube.com/watch?v=91W8Bv9y954" },
            { name: "Career", url: "https://www.youtube.com/watch?v=X68c81_f9cE" },
        ],
        help: [
            { name: "Customer Support", url: "https://www.youtube.com/watch?v=f7_P9M_pMGo" },
            { name: "Delivery Details", url: "https://www.youtube.com/watch?v=zHnC7K2k0t0" },
            { name: "Terms & Conditions", url: "https://www.youtube.com/watch?v=kYmXjSshQ3U" },
            { name: "Privacy Policy", url: "https://www.youtube.com/watch?v=uD4E1A6YlYo" },
        ],
        faq: [
            { name: "Account", url: "https://www.youtube.com/watch?v=68f_p968A9s" },
            { name: "Manage Deliveries", url: "https://www.youtube.com/watch?v=XhI2m_PmsXk" },
            { name: "Orders", url: "https://www.youtube.com/watch?v=Kz6lB69Nf9s" },
            { name: "Payments", url: "https://www.youtube.com/watch?v=8XJv5S9Y0A8" },
        ],
        resources: [
            { name: "Free eBooks", url: "https://www.youtube.com/watch?v=Uq9-324Xj8k" },
            { name: "Development Tutorial", url: "https://www.youtube.com/watch?v=SqcY0GlETPk" },
            { name: "How to - Blog", url: "https://www.youtube.com/watch?v=3-1m6U6E7x4" },
            { name: "Youtube Playlist", url: "https://www.youtube.com/playlist?list=PLB0Wp_S_IpxA" },
        ]
    };

    return (
        <footer className="footer">
            <div className="container">
                <div className="footer__top">
                    <div className="footer__brand">
                        <h1 className="footer__logo">SHOP.CO</h1>
                        <p className="footer__desc">
                            We have clothes that suits your style and which you're proud to wear. From women to men.
                        </p>
                        <div className="footer__socials">
                            <a href="#" className="social-link"><FaTwitter /></a>
                            <a href="#" className="social-link active"><FaFacebookF /></a>
                            <a href="#" className="social-link"><FaInstagram /></a>
                            <a href="#" className="social-link"><FaGithub /></a>
                        </div>
                    </div>
                    <div className="footer__links">
                        <div className="footer__col">
                            <h4>COMPANY</h4>
                            {footerLinks.company.map(link => (
                                <a key={link.name} href={link.url} target="_blank" rel="noreferrer">{link.name}</a>
                            ))}
                        </div>
                        <div className="footer__col">
                            <h4>HELP</h4>
                            {footerLinks.help.map(link => (
                                <a key={link.name} href={link.url} target="_blank" rel="noreferrer">{link.name}</a>
                            ))}
                        </div>
                        <div className="footer__col">
                            <h4>FAQ</h4>
                            {footerLinks.faq.map(link => (
                                <a key={link.name} href={link.url} target="_blank" rel="noreferrer">{link.name}</a>
                            ))}
                        </div>
                        <div className="footer__col">
                            <h4>RESOURCES</h4>
                            {footerLinks.resources.map(link => (
                                <a key={link.name} href={link.url} target="_blank" rel="noreferrer">{link.name}</a>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="footer__bottom">
                    <p className="footer__copy">Shop.co © 2000-2023, All Rights Reserved</p>
                    <div className="footer__payments">
                        <div className="pay-card">VISA</div>
                        <div className="pay-card">MasterCard</div>
                        <div className="pay-card">PayPal</div>
                        <div className="pay-card">ApplePay</div>
                        <div className="pay-card">G Pay</div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;