import React, { useState } from 'react';
import "../Styles/WellnessTips.css";

export default function WellnessTips() {
  const [tips,setTips] = useState([
    "Drink enough water daily",
    "Eat balanced desserts mindfully",
    "Include fruits in your diet",
    "A healthy outside starts from the inside.",
    "If you keep good food in your fridge, you will eat good food",
    "Make eating fruits and vegetables a priority. This is so simple and beneficial, yet most people don’t do it."

  ]);
  const [input, setInput] = useState("");

  const [editIndex, setEditIndex] = useState(null);
  const handleAddTip = () => {

    if(input.trim() === ""){
      return;
    }
    if(editIndex !== null){
      const updatedTips = [...tips];
      updatedTips[editIndex] = input;
      setTips(updatedTips);
      setEditIndex(null);
    }
    else {
      setTips([...tips, input]);
    }
    setInput("");
  };
  const handleDelete = (index) => {
    const filteredTips =
      tips.filter((tip, i) => i !== index);
    setTips(filteredTips);
  };
  const handleEdit = (index) => {
    setInput(tips[index]);
    setEditIndex(index);

  };

  return (
    <div className="tips-page">
      <h1>Wellness Tips</h1>
      <div className="tip-form">
        <input
          type="text"
          placeholder="Enter wellness tip"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />

        <button onClick={handleAddTip}>
          {editIndex !== null ? "Update Tip" : "Add Tip"}
        </button>
      </div>
      <div className="tips-container">
        {tips.map((tip, index) => (
          <div className="tip-card" key={index}>
            <p>{tip}</p>
            <div className="tip-buttons">
              <button
                className="edit-btn"
                onClick={() => handleEdit(index)} > Edit
              </button>
              <button
                className="delete-btn"
                onClick={() => handleDelete(index)} >Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
