import React from 'react';
import "../Styles/RecipesCard.css"

export default function RecipeCard(props) {
  return (
    <div className='recipe-card'>
      <img src={props.image} alt={props.title} />
      <div className="recipe-content">
      <h3>{props.title}</h3>
      <p>{props.description}</p>
      <button>Featured Dessert</button>
      </div>
    </div>
  )
}
