"use client"; // Add this directive to mark it as client-side

import React from 'react';

const Preloader = () => {
  return (
    <div className="flex items-center justify-center h-screen">
      <style jsx>{`
        @keyframes bounce {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-20px);
          }
        }

        .dot {
          width: 20px;
          height: 20px;
          border-radius: 50%;
          margin: 0 10px;
          animation: bounce 0.6s infinite ease-in-out;
        }

        .dot1 {
          background-color: #1992B2;
          animation-delay: 0s;
        }

        .dot2 {
          background-color: #ffab00;
          animation-delay: 0.2s;
        }

        .dot3 {
          background-color: #1992B2;
          animation-delay: 0.4s;
        }
      `}</style>
      <div className="flex space-x-2">
        <div className="dot dot1"></div>
        <div className="dot dot2"></div>
        <div className="dot dot3"></div>
      </div>
    </div>
  );
};

export default Preloader;
