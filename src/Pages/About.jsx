import React from 'react';
import "../Styles/About.css";
import aboutimage from "../assets/images/aboutimage.jpg"

export default function About() {
  return (
    <section className='about'>
    <div className='about-image'>
      <img src={aboutimage} alt="About SweetBalance" />
    </div>
    <div className='about-content'>
      <h1>About SweetBalance</h1>
      <p>
        SweetBalance is a wellness-inspired food and lifestyle platform created to encourage balanced living through healthy recipes, nourishing meals, mindful eating, and wellness tips.
      </p>

        <p>
          Our goal is to make healthy living enjoyable by sharing delicious recipes, desserts, and lifestyle ideas that promote positivity, balance, and everyday wellness.
        </p>

         <button>Learn More</button>
    </div>
    </section>
  )
}
