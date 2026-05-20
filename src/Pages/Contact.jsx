import React, { useState } from 'react';
import "../Styles/Contact.css";

export default function Contact() {
  const [formData, setFormData] = useState({
     name: "",
    email: "",
    message: ""
  });
  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };
  const handleSubmit = (e) => {

    e.preventDefault();

    alert("Message Submitted Successfully!");

    setFormData({
      name: "",
      email: "",
      message: ""
    });

  };
  return (
    <div className='contact-page'>
      <div className='contact-container'>
        <h1>Contact Us</h1>
        <p>We'd love to hear from you. Share your thoughts,
        wellness ideas, or healthy dessert suggestions.</p>
        <form onSubmit={handleSubmit}>
          <input type="text" name='name' placeholder='Enter your name' value={formData.name} onChange={handleChange} />
          <input type="email" name='email' placeholder='Enter your email' value={formData.email} onChange={handleChange} />
          <textarea name="message" placeholder='Enter your message' rows="5" value={formData.message} onChange={handleChange}></textarea>
          <button type='submit'> Send Message </button>
        </form>
      </div>
    </div>
  )
}
