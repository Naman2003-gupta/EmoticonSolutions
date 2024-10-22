"use client"
import React from 'react';
import { motion } from 'framer-motion';

const DigitalMarketingProcess = ({ steps, title, description, title2 }) => {
  return (
    <div className="container mx-auto p-8">
      <h1 className="text-4xl font-bold text-center mb-8">{title2}</h1>
      <h2 className="text-3xl font-bold text-center mb-12">{title}</h2>
      <p className="text-center text-gray-600 mb-12">{description}</p>

      <div className="relative ">
        <div className="absolute  left-1/2 top-0 w-px h-full bg-gray-300 transform -translate-x-1/2 z-0"></div>

        {steps.map((step, index) => (
          <motion.div
            key={index}
            className="mb-16 flex items-center justify-between relative"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeInOut' }}
            viewport={{ once: true, amount: 0.8 }}
          >
            <div className={`w-5/12 ${index % 2 === 0 ? 'pl-32 flex justify-start  text-left' : 'text-left'}`}>
              {index % 2 === 0 ? (
                <div className="max-w-xs  p-2">

                  <div className='flex gap-2 '>
                    <p className="">
                      {step.icon}
                    </p>

                    <h3 className="text-[1.5vw] font-semibold">{step.title}</h3>
                  </div>

                  <p className="text-gray-500">{step.description}</p>
                </div>
              ) : null}
            </div>

            <div
              className="relative w-12 h-12 bg-blue-100 text-blue-500 rounded-full flex items-center justify-center z-10 mx-auto transform transition-transform duration-500 cursor-pointer"
              style={{ transform: "rotate(0deg)", transition: "transform 0.5s" }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = "rotate(360deg)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "rotate(0deg)")}
            >
              {step.icon}
            </div>


            <div className={`w-5/12 ${index % 2 !== 0 ? 'pl-[5vw] flex justify-start  text-left' : ' text-left'}`}>
              {index % 2 !== 0 ? (
                <div className="max-w-xs p-2">
                  <div className='flex gap-2'>
                    <p>{step.icon}</p>
                    <h3 className="text-[1.5vw] font-semibold">{step.title}</h3>
                  </div>

                  <p className="text-gray-500">{step.description}</p>
                </div>
              ) : null}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default DigitalMarketingProcess;




