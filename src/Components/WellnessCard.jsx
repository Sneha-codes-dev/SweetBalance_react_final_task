import React from 'react';
import "../Styles/WellnessCard.css";

export default function WellnessCard(props) {

  return (

    <div className="wellness-card">

      <h3>{props.title}</h3>

      <p>{props.tip}</p>

    </div>

  )
}