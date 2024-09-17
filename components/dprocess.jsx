"use client"
import React from 'react';
import { motion } from 'framer-motion';

const DigitalMarketingProcess = ({ steps }) => {
  return (
    <div className="container mx-auto p-8">
      <h2 className="text-3xl font-bold text-center mb-12">Our Proven Digital Marketing Process</h2>
      <p className="text-center text-gray-600 mb-12">We meticulously follow a data-driven approach to ensure each step of your digital marketing journey yields the best results for your business.</p>

      <div className="relative">
        <div className="absolute left-1/2 top-0 w-px h-full bg-gray-300 transform -translate-x-1/2 z-0"></div>

        {steps.map((step, index) => (
          <motion.div
            key={index}
            className="mb-16 flex items-center justify-between relative"
            initial={{ opacity: 0, y: 50 }} 
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeInOut' }} 
            viewport={{ once: true, amount: 0.8 }}
          >
            <div className={`w-5/12 ${index % 2 === 0 ? 'pl-20 flex justify-start text-left' : 'pr-20 text-left'}`}>
              {index % 2 === 0 ? (
                <div className="max-w-xs">
                  <h3 className="text-xl font-semibold">{step.title}</h3>
                  <p className="text-gray-500">{step.description}</p>
                </div>
              ) : null}
            </div>

            <div className="relative w-12 h-12 bg-blue-100 text-blue-500 rounded-full flex items-center justify-center z-10 mx-auto">
              {step.icon}
            </div>

            <div className={`w-5/12 ${index % 2 !== 0 ? 'pl-20 flex justify-start text-left' : 'pr-20 text-left'}`}>
              {index % 2 !== 0 ? (
                <div className="max-w-xs">
                  <h3 className="text-xl font-semibold">{step.title}</h3>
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
