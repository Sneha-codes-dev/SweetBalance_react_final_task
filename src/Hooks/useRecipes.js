import { useState, useEffect } from "react";
import axios from "axios";

export default function useRecipes() {

  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {

    axios
      .get("https://dummyjson.com/recipes")

      .then((res) => {

        setRecipes(res.data.recipes);
        setLoading(false);

      })

      .catch((err) => {

        setError("Failed to fetch recipes");
        setLoading(false);

      });

  }, []);

  return { recipes, loading, error };

}