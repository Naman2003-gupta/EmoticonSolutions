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
  const [isModalOpen, setIsModalOpen] = useState(false);



  const handleClick = () => {
    setIsModalOpen(true)
  }
  return (
    <div className="text-gray-800 h-full flex pt-[4vw] flex-col items-center justify-center">
      <ContactFormModal isModalOpen={isModalOpen} setIsModalOpen={setIsModalOpen} />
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
          <h1 className="text-[7vw] md:text-[3vw] font-bold text-center lg:text-left ">{title}</h1>
          <p className="text-md lg:text-lg mt-4 text-gray-500 text-center lg:text-start">
            {description}
          </p>
          <div className="mt-8 flex justify-center lg:justify-start">
            <Button
              size="px-8 py-3 text-lg"
              name={buttonText}
              onClick={handleClick}
              className="bg-blue-600 text-white hover:bg-blue-700"
            />
          </div>

          <div className="container text-center mt-[8vw] md:mt-0 lg:text-start md:pt-8">
            {/* <p className="text-lg font-semibold mb-4  lg:text-left">We Are Trusted By</p> */}
            <span className='text-3xl font-semibold '>We are trusted</span>
            <div className="flex flex-wrap justify-center lg:justify-start space-x-0 gap-[3vw]">
              {logos.map((logo, index) => (
                <div
                  key={index}
                  className="h-[25vw] w-[25vw] md:w-[8vw] md:h-[8vw]"
                >
                  <img
                    src={logo.src}
                    alt={logo.alt}
                    className="h-full w-full object-cover"
                    style={{
                      aspectRatio: '3/2',
                      mixBlendMode: 'color-burn',
                    }}
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>

      <div className="container px-4 flex items-center justify-center mb-[1vh]">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 max-w-4xl text-center px-[1vw]">
          {stats.map((stat, index) => (
            <div key={index} className="p-[2vw] rounded-3xl shadow-lg hover:scale-110 hover:cursor-pointer hover:duration-700">
              <h2 className="text-[5vh] md:text-[2vw] font-bold text-center">{stat.value}</h2>
              <p className="text-[3vh] md:text-[1vw]">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ServiceHeero;




