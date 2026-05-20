import React from 'react';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Recipes from "./Pages/Recipes";
import WellnessTips from "./Pages/WellnessTips";
import Gallery from "./Pages/Gallery";
import Contact from "./Pages/Contact";
import Navbar from './Components/Navbar';
import Footer from './Components/Footer';
import RecipeDetails from "./Pages/RecipeDetails";


export default function App() {
  return (
    <div>
      <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element= {<Home />} />
        <Route path="/about" element= {<About />} />
        <Route path="/recipes" element= {<Recipes />} />
        <Route path="/wellness" element= {<WellnessTips />} />
        <Route path="/gallery" element= {<Gallery />} />
        <Route path="/contact" element= {<Contact />} />
        <Route path="/recipe/:id" element={<RecipeDetails />}/>

      </Routes>
      
      <Footer/>
      
      </BrowserRouter>
    </div>
  )
}
