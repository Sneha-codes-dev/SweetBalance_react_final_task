import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import "../Styles/Navbar.css";
import logo from "../assets/images/logo.png"

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <nav className='navbar'>
      <div className='logo-section'>
        <img src={logo} alt="SweetBalance Logo" className='logo-img'/>

        <h2 className='logo'>SweetBalance</h2>

      </div>
      <div className='menu-icon' onClick={()=>setMenuOpen(!menuOpen)}>☰</div>
        <div className={menuOpen ? "nav-links active" : "nav-links"}>
          <NavLink to="/" >Home</NavLink>
          <NavLink to="/about" >About</NavLink>
          <NavLink to="/recipes" >Recipes</NavLink>
          <NavLink to="/wellness" >WellnessTips</NavLink>
          <NavLink to="/gallery" >Gallery</NavLink>
          <NavLink to="/contact" >Contact</NavLink>
        </div>
    </nav>
  )
}
