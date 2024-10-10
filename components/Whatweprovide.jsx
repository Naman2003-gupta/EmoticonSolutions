"use client";
import React from 'react';
import { motion } from 'framer-motion';
import Button from './buttons/button';
import ContactFormModal from "./contactForm/ContactFormModal";

import { useState } from "react"

const WebDesignExperience = ({ mtitle,title, facts, description, buttonText, imageUrl, onButtonClick,
}) => {
  const [isModalOpen,setIsModalOpen] = useState(false)
  const handleClick = ()=>{
    setIsModalOpen(true)
  } 
  return (
    <div className="flex flex-col lg:flex-row items-center overflow-hidden">
      <ContactFormModal isModalOpen={isModalOpen} setIsModalOpen={setIsModalOpen}/>


      <motion.div
        className="lg:w-1/2 px-6 lg:px-16 py-8 lg:py-0"
        initial={{ opacity: 0, x: -100 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
      >
        <h1 className="text-[5vw]  opacity-15 font-bold text-[#1992b2]">
          {mtitle}
        </h1>
        <h1 className="text-4xl font-bold text-gray-800">
          {title}
        </h1>

        <div className="bg-blue-100 p-4 mt-6 rounded-lg">
          <h3 className="text-lg font-semibold text-gray-700">Did you know?</h3>
          <p className="text-gray-600">
            {facts}
          </p>
        </div>

        <ul className="mt-6 space-y-4 text-gray-700">
        
            <li  className="flex items-start">
              <span className="mr-2 text-xl">◉</span>
              <span>{description}</span>
            </li>
          
        </ul>

        <div className="mt-8">
            <Button
              size="px-8 py-3 text-lg"
              name={buttonText}
              onClick={handleClick}
              className="bg-blue-600 text-white hover:bg-blue-700"
            />
          </div>
      </motion.div>

      <motion.div
        className="lg:w-[55vw] flex flex-col justify-center lg:justify-betweenv p-4 mt-8 lg:mt-0"
        // className="lg:w-1/2 px-6 lg:px-16 lg:py-0"
        initial={{ opacity: 0, x: -200 }}
        whileInView={{ opacity: 1, x: 0 }}
        // transition={{ duration: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        // viewport={{ once: true }}
      >
      {/* > */}
        
          <img
           
            className="h-auto shadow-lg mb-4 "
            src={imageUrl}
            alt={imageUrl}
          />
        
      </motion.div>

      
    </div>
  );
};

export default WebDesignExperience;






 {/* <div className='flex px-10 gap-4 flex-col lg:flex-row '>
       <div className='h-auto'>
        <h1 className="text-[5vw]  opacity-15 font-bold text-[#1992b2]">
          {mtitle}
        </h1>
        <h1 className="text-4xl font-bold text-gray-800">
          {title}
        </h1>

        <div className="bg-blue-100 p-4 mt-6 rounded-lg">
          <h3 className="text-lg font-semibold text-gray-700">Did you know?</h3>
          <p className="text-gray-600">
            {facts}
          </p>
          <ul className="mt-6 space-y-4 text-gray-700">

            <li className="flex items-start">
              <span className="mr-2 text-xl">◉</span>
              <span>{description}</span>
            </li>

          </ul>

          <div className="mt-8">
            <Button
              size="px-8 py-3 text-lg"
              name={buttonText}
              onClick={handleClick}
              className="bg-blue-600 text-white hover:bg-blue-700"
            />
          </div>
          </div>

        </div>
        <div>
          <img

            className="h-auto shadow-lg mb-4 "
            src={imageUrl}
            alt={imageUrl}
          />
        </div>
      </div> */}