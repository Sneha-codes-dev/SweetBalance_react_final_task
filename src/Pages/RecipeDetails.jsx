import React from 'react';
import { useParams } from "react-router-dom";

import useRecipes from "../Hooks/useRecipes";

import "../Styles/RecipeDetails.css";

export default function RecipeDetails() {

  const { id } = useParams();

  const { recipes, loading, error } = useRecipes();

  if (loading) {
    return <h2>Loading...</h2>
  }

  if (error) {
    return <h2>{error}</h2>
  }

  const recipe = recipes.find(

    (item) => item.id === Number(id)

  );

  if (!recipe) {
    return <h2>Recipe Not Found</h2>
  }

  return (

    <div className='recipe-details'>

      <img
        src={recipe.image}
        alt={recipe.name}
      />

      <div className='recipe-info'>

        <h1>{recipe.name}</h1>

        <p>
          <strong>Cuisine:</strong> {recipe.cuisine}
        </p>

        <p>
          <strong>Difficulty:</strong> {recipe.difficulty}
        </p>

        <p>
          <strong>Prep Time:</strong> {recipe.prepTimeMinutes} mins
        </p>

        <p>
          <strong>Cook Time:</strong> {recipe.cookTimeMinutes} mins
        </p>

        <h2>Ingredients</h2>

        <ul>

          {recipe.ingredients.map((ingredient, index) => (

            <li key={index}>
              {ingredient}
            </li>

          ))}

        </ul>

        <h2>Instructions</h2>

        <ol>

          {recipe.instructions.map((step, index) => (

            <li key={index}>
              {step}
            </li>

          ))}

        </ol>

      </div>

    </div>

  )
}