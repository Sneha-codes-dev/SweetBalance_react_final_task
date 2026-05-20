import React from 'react';
import Banner from "../Components/Banner";
import RecipeCard from '../Components/RecipeCard';
import WellnessCard from '../Components/WellnessCard';
import "../Styles/Home.css";
import banana_pancake from "../assets/images/banana_pancake.jpg";
import chocolate_cherry_tarts from  "../assets/images/chocolate_cherry_tarts.jpg";
import smothie from "../assets/images/smothie.jpg";
import coconut_pudding from "../assets/images/coconut_pudding.jpg"

export default function Home() {
  const recipes = [
    {
      id: 1,
      title: "PanCakes",
      description: "Healthy pancakes topped with fresh berries.",
      image: banana_pancake
    },
    {
      id: 2,
      title: "Chocolate Cherry Tarts",
      description: "Soft and rich chocolate dessert for sweet cravings.",
      image: chocolate_cherry_tarts
    },

    {
      id: 3,
      title: "Smoothie ",
      description: "Refreshing smoothie packed with nutrients.",
      image: smothie
    },
    {
      id: 4,
      title: "Pudding ",
      description: "Delicious coconut dessert.",
      image: coconut_pudding
    }

  ];

  const wellnessTips = [
    {
      id: 1,
    title: "Stay Hydrated",
    tip: "Drink enough water daily to maintain energy and healthy skin."
    },
     {
    id: 2,
    title: "Balanced Desserts",
    tip: "Choose desserts with natural ingredients and less refined sugar."
  },

  {
    id: 3,
    title: "Healthy Lifestyle",
    tip: "A balanced lifestyle includes mindful eating and regular activity."
  }
  ];

  return (
    <div>
      <Banner />
      <section className='featured-recipes'>
        <h2>Featured Desserts</h2>
        <div className='recipe-container'>
           {recipes.map((recipe) => (
            <RecipeCard key={recipe.id} id={recipe.id} title={recipe.title} description={recipe.description} image={recipe.image} />
           ))}
        </div>
      </section>

      <section className='wellness-section' >
        <h2>Wellness Tips</h2>
  <div className="wellness-grid">
    {wellnessTips.map((item) => (
      <WellnessCard
        key={item.id}
        title={item.title}
        tip={item.tip}
      />
    ))}
  </div>
      </section>
    </div>
  )
}
