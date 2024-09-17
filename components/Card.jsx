"use client";
import React from 'react';
import { FaRocket, FaMobileAlt, FaChartLine, FaSyncAlt, FaPencilRuler, FaTools } from 'react-icons/fa';

// Map icon names to React Icon components
const iconMapping = {
  FaRocket: FaRocket,
  FaTools: FaTools,
  FaMobileAlt: FaMobileAlt,
  FaChartLine: FaChartLine,
  FaSyncAlt: FaSyncAlt,
  FaPencilRuler: FaPencilRuler,
};

const Card = ({ icon, heading, description, hoverClass }) => {
  const IconComponent = icon ? iconMapping[icon] : null;

  return (
    <div className={`w-full max-w-xs bg-gray-100 text-gray-900 shadow-lg shadow-blue-500 rounded-lg p-6 flex flex-col items-center cursor-pointer transition-colors duration-300 ${hoverClass} px-2`}>
      {IconComponent && (
        <div className={`text-3xl mb-4 transition-colors duration-300 ${hoverClass}`}>
          <IconComponent />
        </div>
      )}
      <h2
        className="font-bold mb-2 text-gray-800 truncate text-md lg:text-lg"
      >
        {heading}
      </h2>
      <p
        className="text-center text-gray-600 text-lg md:text-base sm:text-sm"
        // Adjusts description size for different screen sizes
      >
        {description}
      </p>
    </div>
  );
};

export default Card;
