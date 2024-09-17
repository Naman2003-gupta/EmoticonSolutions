"use client"
import { motion } from 'framer-motion';

const TreeSection = () => {
  return (
    <div className="relative flex flex-nowrap justify-between w-[85vmin] h-[65vmin] mx-auto my-8 border-8 border-green-600 transition-transform duration-300 overflow-hidden">
      
      {/* Overlay Section */}
      <motion.div
        initial={{ x: 0 }}
        whileHover={{ x: '-60vmin' }}
        transition={{ duration: 0.4 }}
        className="relative flex w-full h-full p-4 bg-green-800 z-10"
      >
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileHover={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.7 }}
          className="flex flex-col justify-between w-[15vmin] h-full p-2 border-l-3 border-yellow-500"
        >
          <motion.h1
            initial={{ scale: 0.5, opacity: 0 }}
            whileHover={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.7 }}
            className="text-5xl font-bold text-black"
          >
            Trees
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, x: -40 }}
            whileHover={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 0.7 }}
            className="text-xl text-black"
          >
            Kingdom: <em>Plantae</em>
          </motion.p>
        </motion.div>

        {/* Image Section */}
        <motion.div
          initial={{ width: '60vmin' }}
          whileHover={{ width: '30vmin' }}
          transition={{ duration: 0.4 }}
          className="absolute top-0 right-0 h-full bg-cover bg-[url('https://assets.codepen.io/4787486/trees.png')]"
        ></motion.div>

        {/* Dots Section */}
        <motion.div
          initial={{ x: 0 }}
          whileHover={{ x: '1rem' }}
          transition={{ delay: 0.3, duration: 0.7 }}
          className="absolute bottom-4 right-8 flex space-x-2"
        >
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.7 }}
            className="w-4 h-4 bg-yellow-500 border border-indigo-600 rounded-full"
          ></motion.div>
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.7 }}
            className="w-4 h-4 bg-yellow-500 border border-indigo-600 rounded-full"
          ></motion.div>
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.7 }}
            className="w-4 h-4 bg-yellow-500 border border-indigo-600 rounded-full"
          ></motion.div>
        </motion.div>
      </motion.div>

      {/* Text Section */}
      <motion.div
        initial={{ x: '60vmin' }}
        whileHover={{ x: 0 }}
        transition={{ duration: 0.4 }}
        className="absolute top-0 right-0 w-[60vmin] h-full p-8 bg-white shadow-inner overflow-y-auto"
      >
        <p className="mb-6 text-lg leading-6 text-black">
          <img className="inset float-left max-w-[50%] mr-4 mb-4 rounded-md" src="https://assets.codepen.io/4787486/oak_1.jpg" alt="" />
          Trees are woody perennial plants that are a member of the kingdom <em>Plantae</em>. All species of trees are grouped by their genus, family, and order. This helps make identifying and studying trees easier.
        </p>
        <p className="mb-6 text-lg leading-6 text-black">
          Apart from providing oxygen for the planet and beauty when they bloom or turn color, trees are very useful. Certain species of hardwood and softwood trees are excellent for timber, making furniture, and paper.
        </p>
        <p className="mb-6 text-lg leading-6 text-black">
          When managed properly, trees are a good source of renewable energy and construction material.
        </p>
      </motion.div>
    </div>
  );
};

export default TreeSection;
