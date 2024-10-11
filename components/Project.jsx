"use client";

import { motion } from 'framer-motion';

const Card = ({ image, text }) => (
  <div className="relative w-[300px] h-[400px] perspective-1000">
    <motion.div
      className="relative w-full h-full transition-transform duration-300 transform-style-preserve-3d cursor-pointer"
      whileHover={{ rotateY: 180 }}
    >
      <div className="absolute w-full h-full bg-cover bg-center border-4 border-[#DDEFF4] backface-hidden" style={{ backgroundImage: `url(${image})` }}>
      </div>

      <div className="absolute w-full h-full px-10 bg-[#DDEFF4] text-gray-700 flex items-center justify-center backface-hidden rotate-y-180 md: rotate-y-180">
        <p className="text-xl">{text}</p>
      </div>
    </motion.div>
  </div>
);

const ProjectCards = ({ cardData }) => {
  return (
    <div className="container mx-auto p-8">
      <h1 className="text-3xl font-bold text-center mb-8">Live Demo</h1>
      <div className="flex flex-wrap gap-4 justify-center">
        {cardData.map((card, index) => (
          <Card key={index} image={card.image} text={card.text} />
        ))}
      </div>
    </div>
  );
};

export default ProjectCards;