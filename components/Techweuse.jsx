"use client"

import { motion } from 'framer-motion';

const Animation = () => {
  const slideVariantsLeft = {
    animate: {
      x: ['0%', '-100%'],  
      transition: {
        x: {
          repeat: Infinity,  
          repeatType: 'loop',
          ease: 'linear',
          duration: 10,  
        },
      },
    },
  };

  const slideVariantsRight = {
    animate: {
      x: ['-100%', '0%'],  
      transition: {
        x: {
          repeat: Infinity,
          repeatType: 'loop',
          ease: 'linear',
          duration: 15,
        },
      },
    },
  };

  const slideVariantsLeftThirdCarousel = {
    animate: {
      x: ['0%', '-100%'],  
      transition: {
        x: {
          repeat: Infinity,
          repeatType: 'loop',
          ease: 'linear',
          duration: 15,  
        },
      },
    },
  };

  return (
    <div>
        <h1 className="text-4xl font-bold text-center mb-8">Technologies We Use</h1>
          <div className="overflow-hidden w-screen">
      <motion.div
        className="flex"
        variants={slideVariantsLeft}
        animate="animate"
      >
        <div className="flex gap-3  w-[15%] h-14 sm:h-32 md:h-40 lg:h-48 xl:h-56">
          <img className="flex-shrink-0 w-full h-full" src="/techimg/figma.png" alt="1" />
          <img className="flex-shrink-0 w-full h-full" src="/techimg/react.png" alt="2" />
          <img className="flex-shrink-0 w-full h-full" src="/techimg/Python.png" alt="3" />
          <img className="flex-shrink-0 w-full h-full" src="/techimg/node-js.png" alt="4" />
          <img className="flex-shrink-0 w-full h-full" src="/techimg/next.png" alt="5" />
          <img className="flex-shrink-0 w-full h-full" src="/techimg/mysql.png" alt="6" />
          <img className="flex-shrink-0 w-full h-full" src="/techimg/mui.png" alt="7" />
          <img className="flex-shrink-0 w-full h-full" src="/techimg/mongodb.png" alt="8" />
          <img className="flex-shrink-0 w-full h-full" src="/techimg/js.png" alt="9" />
          <img className="flex-shrink-0 w-full h-full" src="/techimg/html.png" alt="10" />
          <img className="flex-shrink-0 w-full h-full" src="/techimg/Firebase.png" alt="11" />
          <img className="flex-shrink-0 w-full h-full" src="/techimg/express.png" alt="12" />
          <img className="flex-shrink-0 w-full h-full" src="/techimg/css.png" alt="13" />



        </div>
      </motion.div>

      <motion.div
        className="flex mt-4"
        variants={slideVariantsRight}
        animate="animate"
      >
        <div className="flex gap-3  w-[15%] h-14 sm:h-32 md:h-40 lg:h-48 xl:h-56">
          <img className="flex-shrink-0 w-full h-full" src="/techimg/react.png" alt="carouse l " />
          <img className="flex-shrink-0 w-full h-full" src="/techimg/figma.png" alt="carousel 2" />
          <img className="flex-shrink-0 w-full h-full" src="/techimg/js.png" alt="carousel 3" />
          <img className="flex-shrink-0 w-full h-full" src="/techimg/mysql.png" alt="carousel 4" />
          <img className="flex-shrink-0 w-full h-full" src="/techimg/next.png" alt="carousel 5" />
          <img className="flex-shrink-0 w-full h-full" src="/techimg/Python.png" alt="carousel 6" />
          <img className="flex-shrink-0 w-full h-full" src="/techimg/node-js.png" alt="carousel 7" />
          <img className="flex-shrink-0 w-full h-full" src="/techimg/mui.png" alt="carousel 8" />
          <img className="flex-shrink-0 w-full h-full" src="/techimg/express.png" alt="carousel 9" />
          <img className="flex-shrink-0 w-full h-full" src="/techimg/html.png" alt="carousel 10" />
          <img className="flex-shrink-0 w-full h-full" src="/techimg/css.png" alt="carousel 11" />
          <img className="flex-shrink-0 w-full h-full" src="/techimg/Firebase.png" alt="carousel 12" />

        </div>
      </motion.div>

      <motion.div
        className="flex mt-4"
        variants={slideVariantsLeftThirdCarousel}
        animate="animate"
      >
        <div className="flex gap-3 w-[15%] h-14 sm:h-32 md:h-40 lg:h-48 xl:h-56">
          <img className="flex-shrink-0 w-full h-full" src="/techimg/html.png" alt="carousel 1" />
          <img className="flex-shrink-0 w-full h-full" src="/techimg/css.png" alt="carousel 2" />
          <img className="flex-shrink-0 w-full h-full" src="/techimg/express.png" alt="carousel 3" />
          <img className="flex-shrink-0 w-full h-full" src="/techimg/figma.png" alt="carousel 4" />
          <img className="flex-shrink-0 w-full h-full" src="/techimg/Firebase.png" alt="carousel 5" />
          <img className="flex-shrink-0 w-full h-full" src="/techimg/js.png" alt="carousel 6" />
          <img className="flex-shrink-0 w-full h-full" src="/techimg/mongodb.png" alt="carousel 7" />
          <img className="flex-shrink-0 w-full h-full" src="/techimg/mui.png" alt="carousel 8" />
          <img className="flex-shrink-0 w-full h-full" src="/techimg/mysql.png" alt="carousel 9" />
          <img className="flex-shrink-0 w-full h-full" src="/techimg/next.png" alt="carousel 10" />
          <img className="flex-shrink-0 w-full h-full" src="/techimg/node-js.png" alt="carousel 11" />
          <img className="flex-shrink-0 w-full h-full" src="/techimg/Python.png" alt="carousel 12" />
          <img className="flex-shrink-0 w-full h-full" src="/techimg/react.png" alt="carousel 13" />
          
          
        </div>

      </motion.div>
    </div>
    </div>
  );
};

export default Animation;