"use client";

import React, { useState } from 'react';

<<<<<<< Updated upstream
const Button = ({ size, name, onClick=()=>{}, type='' }) => {
=======
const Button = ({ size, name, onClick }) => {
  
>>>>>>> Stashed changes
  const [isHovered, setIsHovered] = useState(false);

  return (
    <button
    type={type}
      onClick={onClick}
      className={`rounded-full transition-all duration-300 ease-in-out border-2 border-[#1992B2] ${size}`}
      style={{
        color: isHovered ? '#000000' : '#FFFFFF', // Black text on hover, white text otherwise
        backgroundColor: isHovered ? 'transparent' : '#1992B2', // Transparent on hover, solid on unhover
        animation: isHovered ? 'slide-out 0.4s ease-in-out forwards' : 'slide-in 0.4s ease-in-out forwards',
        backgroundImage: isHovered
          ? 'linear-gradient(to right, transparent 50%, #1992B2 50%)'
          : 'linear-gradient(to right, #1992B2 50%, transparent 50%)',
        backgroundPosition: isHovered ? 'left bottom' : 'right bottom',
        backgroundSize: '200% 100%',
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {name}
      <style jsx>{`
        @keyframes slide-in {
          0% {
            background-position: left bottom;
          }
          100% {
            background-position: right bottom;
          }
        }

        @keyframes slide-out {
          0% {
            background-position: right bottom;
          }
          100% {
            background-position: left bottom;
          }
        }
      `}</style>
    </button>
  );
};

export default Button;
