"use client";
import React, { useState, Suspense } from 'react';
import { motion } from 'framer-motion';
import Button from './buttons/button';
import ContactFormModal from "./contactForm/ContactFormModal";

// Simulating the ImageLoader component with a promise to handle image loading
const ImageLoader = ({ imageUrl, altText }) => {
  const [loaded, setLoaded] = useState(false);

  React.useEffect(() => {
    const img = new Image();
    img.src = imageUrl;
    img.onload = () => setLoaded(true);
  }, [imageUrl]);

  return (
    <>
      {!loaded && (
        <div className="flex justify-center items-center h-48">
          <div className="spinner-border animate-spin inline-block w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full" role="status">
            <span className="sr-only">Loading...</span>
          </div>
        </div>
      )}
      {loaded && (
        <img
          src={imageUrl}
          alt={altText}
          className="h-auto shadow-lg mb-4 object-cover"
        />
      )}
    </>
  );
};

const ImageComponent = React.lazy(() => import('./ImageLoader'));

const WebDesignExperience = ({
  mtitle, title, facts, description, buttonText, imageUrl, onButtonClick
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleClick = () => {
    setIsModalOpen(true);
  }

  return (
    <div className="flex flex-col lg:flex-row-reverse items-center overflow-hidden">
      <ContactFormModal isModalOpen={isModalOpen} setIsModalOpen={setIsModalOpen} />

      <motion.div
        className="lg:w-1/2 px-6 lg:px-16 py-8 lg:py-0"
        initial={{ opacity: 0, x: -100 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
      >
        <h1 className="text-[5vw] opacity-15 font-bold text-[#1992b2]">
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
      </motion.div>

      <motion.div
        className="lg:w-[55vw] flex flex-col justify-center lg:justify-center p-4 mt-8 lg:mt-0"
        initial={{ opacity: 0, x: -200 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        {/* Use Suspense for image loading with fallback */}
        <Suspense fallback={
          <div className="flex justify-center items-center h-48">
            <div className="spinner-border animate-spin inline-block w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full" role="status">
              <span className="sr-only">Loading...</span>
            </div>
          </div>
        }>
          <ImageLoader imageUrl={imageUrl} altText="Experience Image" />
        </Suspense>
      </motion.div>
    </div>
  );
};

export default WebDesignExperience;
