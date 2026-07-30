import React from "react";
import "./Splash.css";

function Splash({ onStart }) {
  return (
    <div className="splash-container">
      <div className="logo">
        AB
      </div>

      <h1>Face AI Detector</h1>

      <p>
        Welcome to the AI-powered human face authenticity detection system
      </p>

      <button onClick={onStart}>
        START
      </button>

      <span>
        Made by Breouatte Abdrrahmene
      </span>
    </div>
  );
}

export default Splash;