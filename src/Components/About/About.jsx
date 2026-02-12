import React from 'react';
import './About.css';
import casualImg from './images/casual.png';
import formalImg from './images/formal.png';
import partyImg from './images/party.png';
import gymImg from './images/gym.png';

const About = () => {
  return (
    <section className="about">
      <div className="container">
        <div className="about__card">
          <h2 className="about__title">BROWSE BY DRESS STYLE</h2>
          <div className="about__grid">
            <div className="about__item about__item--small">
              <img src={casualImg} alt="Casual Style" />
              <h3 className="about__item-title">Casual</h3>
            </div>
            <div className="about__item about__item--large">
              <img src={formalImg} alt="Formal Style" />
              <h3 className="about__item-title">Formal</h3>
            </div>
            <div className="about__item about__item--large">
              <img src={partyImg} alt="Party Style" />
              <h3 className="about__item-title">Party</h3>
            </div>
            <div className="about__item about__item--small">
              <img src={gymImg} alt="Gym Style" />
              <h3 className="about__item-title">Gym</h3>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;