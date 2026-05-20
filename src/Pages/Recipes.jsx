import React, {useState } from 'react';
import useRecipes from "../Hooks/useRecipes";
import "../Styles/Recipes.css";
import { useNavigate } from "react-router-dom";

export default function Recipes() {

  const navigate = useNavigate();
  const { recipes, loading, error } = useRecipes();
  const [search, setSearch] = useState("");
  const [difficulty, setDifficulty] = useState("All");
  

  if(loading){
  return <h2 className='loading'>Loading Recipes...</h2>
}
  if(error) {
    return <h2>{error}</h2>
  }

  const filteredRecipes = recipes.filter((recipe) => {
    const searchMatch =
    recipe.name.toLowerCase()
    .includes(search.toLowerCase());

  const difficultyMatch =
    difficulty === "All" ||
    recipe.difficulty === difficulty;

  return searchMatch && difficultyMatch;
  })

  return (
    <div className='recipes-page'>
      <h1>Healthy Recipes Page</h1>
      <div className='recipe-filters'>
        <input type="text" placeholder='Search recipes...' value={search} onChange={(e) => setSearch(e.target.value)} />
        <select value={difficulty} onChange={(e) => setDifficulty(e.target.value)}>
        <option value="All">All</option>
        <option value="Easy">Easy</option>
        <option value="Medium">Medium</option>
        </select>
      </div>
      
      <div className='recipes-grid'>
          {filteredRecipes.slice(0,10).map((recipe) => (
            <div className="recipe-box" key={recipe.id}>
              <img
              src={recipe.image}
              alt={recipe.name}
            />
            <h3>{recipe.name}</h3>
            <p>
              Cuisine: {recipe.cuisine}
            </p>

            <p>
              Difficulty: {recipe.difficulty}
            </p>
            <button className='recipe-btn' onClick={() => navigate(`/recipe/${recipe.id}`)}>
            View Recipe
            </button>

          </div>

          ))}
      </div>
    </div>
  )
}
