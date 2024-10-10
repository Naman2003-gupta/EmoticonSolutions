import React from 'react';
import Button from '../buttons/button';

const ParallaxSection = ({ heading, description, buttonText, buttonSize, buttonOnClick, backgroundImage }) => {
  return (
    <div className="relative w-full h-[60vw] md:h-auto overflow-hidden my-[0vw] mx-[5vw] rounded-lg">
      {/* Parallax Background */}
      <div
        className="absolute inset-0 bg-center bg-contain md:bg-cover rounded-lg h-full sm:h-auto"
        style={{
          backgroundImage: `url(${backgroundImage})`,
          backgroundAttachment: 'fixed',
          backgroundPosition: 'center',
        }}
      />
      {/* Content Overlay */}
      <div className="relative flex w-full h-full flex-col md:flex-row items-center md:h-[25vw] text-white p-6 bg-black bg-opacity-35 rounded-lg">
        {/* Left Section - Heading and Description */}
        <div className="md:w-1/2 flex flex-col items-start">
          <h1 className="text-[5vw] md:text-[3vw] font-bold md:mb-4">{heading}</h1>
          <p className="text-[3.5vw] md:text-[1.5vw] md:mb-6">{description}</p>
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
