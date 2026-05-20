import React from 'react';
import { useNavigate } from 'react-router-dom';
import "../Styles/Banner.css";
// import banner from "../assets/images/banner.jpg";
import hero from "../assets/images/hero.jpg"

export default function Banner() {
  const navigate = useNavigate();

  return (

    <section className='banner'>

      <img
        src={hero}
        alt="Healthy Dessert"
        className='banner-img'
      />

      <div className='banner-content'>

        <h1>
          Healthy Food For A Balanced Lifestyle
        </h1>

        <p>
          Discover delicious desserts, wellness tips,
          and healthy recipes made with love.
        </p>

        <div className='banner-buttons'>

          <button onClick={()=> navigate("/recipes")}>
            Explore Recipes
          </button>

          <button className='secondary-btn' onClick={()=> navigate("/wellness")}>
            Wellness Tips
          </button>

        </div>

      </div>

    </section>
  )
}