"use client";
import React from 'react';
import Button from './buttons/button';
import { useState } from 'react';
import ContactFormModal from "./contactForm/ContactFormModal";

const MobileAppDevelopment = ({
  buttonText, 
}
  ) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
  
    const handleClick = () => {
      setIsModalOpen(true);
    }
  return (
    <div className="bg-blue-400 py-12">
            <ContactFormModal isModalOpen={isModalOpen} setIsModalOpen={setIsModalOpen} />

      <div className="container mx-auto flex flex-col md:flex-row items-center px-4">
        <div className="text-white md:w-2/3">
          <h1 className="text-4xl font-bold mb-4">
            Custom <span className="text-black">Mobile App Development</span> to
            Meet Business-Specific Challenges
          </h1>
          <p className="text-lg mb-6">
            Our experienced mobile development and consulting team will help you
            transform your business digitally with an advanced tech suite.
          </p>
          {/* <button className="bg-white text-blue-500 font-semibold py-2 px-4 rounded-full shadow-lg hover:bg-blue-600 hover:text-white flex items-center">
            Start a Discussion
            <span className="ml-2">→</span>
          </button> */}
          <div className="mt-8">
          <Button
            size="px-8 py-3 text-lg"
            name={buttonText}
            onClick={handleClick}
            className="bg-blue-800 text-white hover:bg-blue-700"
          />
        </div>
        </div>
        <div className="md:w-1/3 mt-8 md:mt-0">
          <img
            src="https://img.freepik.com/free-photo/representations-user-experience-interface-design_23-2150038905.jpg?uid=R162705907&ga=GA1.1.905242864.1725963012&semt=ais_hybrid" // Replace with your image source
            alt="Mobile App Development"
            className="w-full h-auto"
          />
        </div>
      </div>
    </div>
  );
};

export default MobileAppDevelopment;
