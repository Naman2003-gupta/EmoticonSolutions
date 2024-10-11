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
  const [isModalOpen,setIsModalOpen] = useState(false);



  const handleClick = ()=>{
    setIsModalOpen(true)
  }
  return (
    <div className="text-gray-800 h-full flex pt-[4vw] flex-col items-center justify-center">
      <ContactFormModal isModalOpen={isModalOpen} setIsModalOpen={setIsModalOpen}/>
      <div
        className=" flex flex-col lg:flex-row items-center h-full justify-between py-[2vw] px-[3vw]"
      >
        {/*Image section  */}
        <div className="w-1/2 h-[70vw] md:h-[25vw] flex justify-center ">
          <div className="relative">
            <img
              src={gifUrl} 
              alt="GIF"
              className="rounded-lg shadow-lg h-full w-full object-cover"
              loading="lazy"
            />
          </div>
        </div>

{/* Text Section */}
        <div className="text-left lg:w-1/2 lg:pl-8">
          <h1 className="text-[7vw] md:text-[3vw] font-bold text-center md:text-left">{title}</h1>
          <p className="text-md lg:text-lg mt-4 text-gray-500">
            {description}
          </p>
          <div className="mt-8 flex justify-center md:justify-start">
            <Button
              size="px-8 py-3 text-lg"
              name={buttonText}
              onClick={handleClick}
              className="bg-blue-600 text-white hover:bg-blue-700"
            />
          </div>
          
          <div className="container text-center md:text-start mx-auto lg:pt-8">
            {/* <p className="text-lg font-semibold mb-4  lg:text-left">We Are Trusted By</p> */}
            <span className='text-3xl font-semibold '>We are trusted</span>
            <div className="flex flex-wrap justify-center md:justify-start space-x-6 lg:space-x-10 mt-4">
              {logos.map((logo, index) => (
                <img
                  key={index}
                  src={logo.src}
                  alt={logo.alt}
                  className="h-20 object-cover"
                  loading="lazy"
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




