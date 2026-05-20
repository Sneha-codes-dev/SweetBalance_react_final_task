import React from 'react';
import "../Styles/Footer.css";

export default function Footer() {

  return (

    <footer className="footer">
      <div className="footer-content">
        <div className="footer-brand">
          <h2>SweetBalance</h2>
          <p>
            Healthy desserts and wellness inspiration
            for a balanced lifestyle.
          </p>
        </div>
        <div className="footer-links">
          <h3>Quick Links</h3>
          <ul>
            <li>Home</li>
            <li>About</li>
            <li>Recipes</li>
            <li>Contact</li>
          </ul>
        </div>
        <div className="footer-social">
          <h3>Follow Us</h3>
          <p>Instagram</p>
          <p>Pinterest</p>
          <p>YouTube</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>
          © 2026 SweetBalance. All Rights Reserved.
        </p>
      </div>
    </footer>
  )
}