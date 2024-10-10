"use client"
import React from "react";
import Button from './buttons/button';
import ContactFormModal from "./contactForm/ContactFormModal";
import { useState } from "react"

const ServiceHeero = ({
  title,
  description,
  buttonText,
  onButtonClick,
  gifUrl,
  logos,
  stats
}) => {
  const [isModalOpen,setIsModalOpen] = useState(false)
  const handleClick = ()=>{
    setIsModalOpen(true)
  }
  return (
    <div className="text-gray-800 min-h-screen flex flex-col items-center justify-center">
      <ContactFormModal isModalOpen={isModalOpen} setIsModalOpen={setIsModalOpen}/>
      <div
        className="container mx-auto flex flex-col lg:flex-row items-center justify-between p-8 lg:p-28"
      >
        <div className="mt-8 lg:mt-0 lg:w-1/2 flex justify-center lg:justify-start">
          <div className="relative">
            <img
              src={gifUrl} 
              alt="GIF"
              className="rounded-lg shadow-lg max-w-full"
            />
          </div>
        </div>

        <div className="text-left lg:w-1/2 lg:pl-8">
          <h1 className="text-3xl lg:text-4xl font-bold">{title}</h1>
          <p className="text-md lg:text-lg mt-4 text-gray-500">
            {description}
          </p>
          <div className="mt-8">
            <Button
              size="px-8 py-3 text-lg"
              name={buttonText}
              onClick={handleClick}
              className="bg-blue-600 text-white hover:bg-blue-700"
            />
          </div>
          <div className="container mx-auto text-left lg:pt-8">
            <p className="text-lg font-semibold mb-4 text-center lg:text-left">We Are Trusted By</p>
            <div className="flex flex-wrap justify-center lg:justify-start space-x-6 lg:space-x-10 mt-4">
              {logos.map((logo, index) => (
                <img
                  key={index}
                  src={logo.src}
                  alt={logo.alt}
                  className="h-14"
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto p-8 text-center">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 max-w-4xl mx-auto">
          {stats.map((stat, index) => (
            <div key={index}>
              <h2 className="text-3xl font-bold">{stat.value}</h2>
              <p>{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ServiceHeero;




