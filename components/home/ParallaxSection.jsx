import React from 'react';
import Button from '../buttons/button'

const ParallaxSection = ({ heading, description, buttonText, buttonSize, buttonOnClick }) => {
  return (
    <div className="relative h-auto overflow-hidden mt-20">
      {/* Parallax Background */}
      <div
        className="absolute inset-0 bg-cover bg-center rounded-lg"
        style={{
          backgroundImage: 'url(https://images.pexels.com/photos/3184289/pexels-photo-3184289.jpeg)',
          backgroundAttachment: 'fixed',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'blur(2px)', // Optional: Adds a blur effect to the background image
        }}
      />

      {/* Content Overlay */}
      <div className="relative flex flex-col md:flex-row items-center h-[50vh] text-white p-6 bg-black bg-opacity-50 rounded-lg">
        {/* Left Section - Heading and Description */}
        <div className="md:w-1/2 flex flex-col items-start">
          <h1 className="text-[4vw] md:text-[3vw] font-bold mb-4">{heading}</h1>
          <p className="text-[2.5vw] md:text-[1.5vw] mb-6">{description}</p>
        </div>

        {/* Right Section - Button */}
        <div className="md:w-1/2 flex justify-end">
          <Button
            name={buttonText}
            size={buttonSize}
            onClick={buttonOnClick}
          />
        </div>
      </div>
    </div>
  );
};

export default ParallaxSection;
