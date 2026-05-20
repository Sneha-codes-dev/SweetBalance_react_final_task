import React from 'react';
import "../Styles/Gallery.css";
import tiramisu from "../assets/images/tiramisu.jpg";
import mini_cheesecakes from "../assets/images/mini_cheesecakes.jpg";
import frozen_treats from "../assets/images/frozen_treats.jpg";
import fruit_waffle from "../assets/images/fruit_waffle.jpg";




export default function Gallery() {
  const galleryImages = [
    tiramisu,
    mini_cheesecakes,
    frozen_treats,
    fruit_waffle,
    frozen_treats,
    fruit_waffle
  ];
  return (
    <div className='gallery-page'>
      <h1>Sweet Gallery </h1>
      <p>Explore our collection of healthy desserts,wellness creations, and aesthetic treats.</p>
      <div className='gallery-grid'>
        {galleryImages.map((image,index) => (
          <div className='gallery-card' key={index}>
            <img src={image} alt="Dessert" />
          </div>
        ))}

      </div>
    </div>
  )
}
