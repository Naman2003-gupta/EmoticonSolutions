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
    <div className="overflow-hidden w-screen">
      <motion.div
        className="flex"
        variants={slideVariantsLeft}
        animate="animate"
      >
        <div className="flex gap-3  w-[30%] h-24 sm:h-32 md:h-40 lg:h-48 xl:h-56">
          <img className="flex-shrink-0 w-full h-full" src="https://img.freepik.com/free-photo/cartoon-boy-character-mountain_23-2151362997.jpg?w=1060" alt="carousel 1" />
          <img className="flex-shrink-0 w-full h-full" src="https://img.freepik.com/free-photo/cartoon-boy-character-mountain_23-2151362997.jpg?w=1060" alt="carousel 1" />
          <img className="flex-shrink-0 w-full h-full" src="https://img.freepik.com/free-photo/cartoon-boy-character-mountain_23-2151362997.jpg?w=1060" alt="carousel 2" />
          <img className="flex-shrink-0 w-full h-full" src="https://img.freepik.com/free-photo/cartoon-boy-character-mountain_23-2151362997.jpg?w=1060" alt="carousel 2" />
          <img className="flex-shrink-0 w-full h-full" src="https://img.freepik.com/free-photo/cartoon-boy-character-mountain_23-2151362997.jpg?w=1060" alt="carousel 2" />
          <img className="flex-shrink-0 w-full h-full" src="https://img.freepik.com/free-photo/cartoon-boy-character-mountain_23-2151362997.jpg?w=1060" alt="carousel 1" />
          <img className="flex-shrink-0 w-full h-full" src="https://img.freepik.com/free-photo/cartoon-boy-character-mountain_23-2151362997.jpg?w=1060" alt="carousel 1" />
          <img className="flex-shrink-0 w-full h-full" src="https://img.freepik.com/free-photo/cartoon-boy-character-mountain_23-2151362997.jpg?w=1060" alt="carousel 1" />
        </div>
      </motion.div>

      <motion.div
        className="flex mt-4"
        variants={slideVariantsRight}
        animate="animate"
      >
        <div className="flex gap-3  w-[30%] h-24 sm:h-32 md:h-40 lg:h-48 xl:h-56">
          <img className="flex-shrink-0 w-full h-full" src="https://img.freepik.com/free-photo/cartoon-boy-character-mountain_23-2151362997.jpg?w=1060" alt="carousel 2" />
          <img className="flex-shrink-0 w-full h-full" src="https://img.freepik.com/free-photo/cartoon-boy-character-mountain_23-2151362997.jpg?w=1060" alt="carousel 2" />
          <img className="flex-shrink-0 w-full h-full" src="https://img.freepik.com/free-photo/cartoon-boy-character-mountain_23-2151362997.jpg?w=1060" alt="carousel 2" />
          <img className="flex-shrink-0 w-full h-full" src="https://img.freepik.com/free-photo/cartoon-boy-character-mountain_23-2151362997.jpg?w=1060" alt="carousel 2" />
          <img className="flex-shrink-0 w-full h-full" src="https://img.freepik.com/free-photo/cartoon-boy-character-mountain_23-2151362997.jpg?w=1060" alt="carousel 2" />
          <img className="flex-shrink-0 w-full h-full" src="https://img.freepik.com/free-photo/cartoon-boy-character-mountain_23-2151362997.jpg?w=1060" alt="carousel 2" />
          <img className="flex-shrink-0 w-full h-full" src="https://img.freepik.com/free-photo/cartoon-boy-character-mountain_23-2151362997.jpg?w=1060" alt="carousel 2" />
          <img className="flex-shrink-0 w-full h-full" src="https://img.freepik.com/free-photo/cartoon-boy-character-mountain_23-2151362997.jpg?w=1060" alt="carousel 2" />
          <img className="flex-shrink-0 w-full h-full" src="https://img.freepik.com/free-photo/cartoon-boy-character-mountain_23-2151362997.jpg?w=1060" alt="carousel 2" />
        </div>
      </motion.div>

      <motion.div
        className="flex mt-4"
        variants={slideVariantsLeftThirdCarousel}
        animate="animate"
      >
        <div className="flex gap-3 w-[30%] h-24 sm:h-32 md:h-40 lg:h-48 xl:h-56">
          <img className="flex-shrink-0 w-full h-full" src="https://img.freepik.com/free-photo/cartoon-boy-character-mountain_23-2151362997.jpg?w=1060" alt="carousel 3" />
          <img className="flex-shrink-0 w-full h-full" src="https://img.freepik.com/free-photo/cartoon-boy-character-mountain_23-2151362997.jpg?w=1060" alt="carousel 2" />
          <img className="flex-shrink-0 w-full h-full" src="https://img.freepik.com/free-photo/cartoon-boy-character-mountain_23-2151362997.jpg?w=1060" alt="carousel 2" />
          <img className="flex-shrink-0 w-full h-full" src="https://img.freepik.com/free-photo/cartoon-boy-character-mountain_23-2151362997.jpg?w=1060" alt="carousel 2" />

          <img className="flex-shrink-0 w-full h-full" src="https://img.freepik.com/free-photo/cartoon-boy-character-mountain_23-2151362997.jpg?w=1060" alt="carousel 3" />
          <img className="flex-shrink-0 w-full h-full" src="https://img.freepik.com/free-photo/cartoon-boy-character-mountain_23-2151362997.jpg?w=1060" alt="carousel 3" />
          <img className="flex-shrink-0 w-full h-full" src="https://img.freepik.com/free-photo/cartoon-boy-character-mountain_23-2151362997.jpg?w=1060" alt="carousel 3" />
          <img className="flex-shrink-0 w-full h-full" src="https://img.freepik.com/free-photo/cartoon-boy-character-mountain_23-2151362997.jpg?w=1060" alt="carousel 3" />
        </div>
      </motion.div>
    </div>
  );
};

export default Animation;
