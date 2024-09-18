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
          <img className="flex-shrink-0 w-full h-full" src="https://cdn-hjokj.nitrocdn.com/xKvPrJeRKcMfBVHKpjbxbYMvqmxtHXge/assets/images/optimized/rev-0a84b58/www.apptunix.com/wp-content/uploads/2023/09/namshi.svg" alt="carousel 1" />
          <img className="flex-shrink-0 w-full h-full" src="https://cdn-hjokj.nitrocdn.com/xKvPrJeRKcMfBVHKpjbxbYMvqmxtHXge/assets/images/optimized/rev-0a84b58/www.apptunix.com/wp-content/uploads/2023/09/3rd_9.svg" alt="carousel 1" />
          <img className="flex-shrink-0 w-full h-full" src="https://cdn-hjokj.nitrocdn.com/xKvPrJeRKcMfBVHKpjbxbYMvqmxtHXge/assets/images/optimized/rev-0a84b58/www.apptunix.com/wp-content/uploads/2023/09/3rd_12.svg" alt="carousel 2" />
          <img className="flex-shrink-0 w-full h-full" src="https://cdn-hjokj.nitrocdn.com/xKvPrJeRKcMfBVHKpjbxbYMvqmxtHXge/assets/images/optimized/rev-0a84b58/www.apptunix.com/wp-content/uploads/2023/09/3rd_2.svg" alt="carousel 2" />
          <img className="flex-shrink-0 w-full h-full" src="https://cdn-hjokj.nitrocdn.com/xKvPrJeRKcMfBVHKpjbxbYMvqmxtHXge/assets/images/optimized/rev-0a84b58/www.apptunix.com/wp-content/uploads/2023/09/vrbo.svg" alt="carousel 1" />
          <img className="flex-shrink-0 w-full h-full" src="https://cdn-hjokj.nitrocdn.com/xKvPrJeRKcMfBVHKpjbxbYMvqmxtHXge/assets/images/optimized/rev-0a84b58/www.apptunix.com/wp-content/uploads/2023/09/cure.svg" alt="carousel 1" />
          <img className="flex-shrink-0 w-full h-full" src="https://cdn-hjokj.nitrocdn.com/xKvPrJeRKcMfBVHKpjbxbYMvqmxtHXge/assets/images/optimized/rev-0a84b58/www.apptunix.com/wp-content/uploads/2023/09/thinkme.svg" alt="carousel 2" />
          <img className="flex-shrink-0 w-full h-full" src="https://cdn-hjokj.nitrocdn.com/xKvPrJeRKcMfBVHKpjbxbYMvqmxtHXge/assets/images/optimized/rev-0a84b58/www.apptunix.com/wp-content/uploads/2023/09/mealroom-1.svg" alt="carousel 1" />
          <img className="flex-shrink-0 w-full h-full" src="https://cdn-hjokj.nitrocdn.com/xKvPrJeRKcMfBVHKpjbxbYMvqmxtHXge/assets/images/optimized/rev-0a84b58/www.apptunix.com/wp-content/uploads/2023/09/3rd_5.svg" alt="carousel 1" />
          <img className="flex-shrink-0 w-full h-full" src="https://cdn-hjokj.nitrocdn.com/xKvPrJeRKcMfBVHKpjbxbYMvqmxtHXge/assets/images/optimized/rev-0a84b58/www.apptunix.com/wp-content/uploads/2023/09/3rd_10.svg" alt="carousel 1" />
          <img className="flex-shrink-0 w-full h-full" src="https://cdn-hjokj.nitrocdn.com/xKvPrJeRKcMfBVHKpjbxbYMvqmxtHXge/assets/images/optimized/rev-0a84b58/www.apptunix.com/wp-content/uploads/2023/09/leave.svg" alt="carousel 1" />
          <img className="flex-shrink-0 w-full h-full" src="https://cdn-hjokj.nitrocdn.com/xKvPrJeRKcMfBVHKpjbxbYMvqmxtHXge/assets/images/optimized/rev-0a84b58/www.apptunix.com/wp-content/uploads/2023/09/chommiebite.svg" alt="carousel 1" />
          <img className="flex-shrink-0 w-full h-full" src="https://cdn-hjokj.nitrocdn.com/xKvPrJeRKcMfBVHKpjbxbYMvqmxtHXge/assets/images/optimized/rev-0a84b58/www.apptunix.com/wp-content/uploads/2023/09/anoukin.svg" alt="carousel 1" />



        </div>
      </motion.div>

      <motion.div
        className="flex mt-4"
        variants={slideVariantsRight}
        animate="animate"
      >
        <div className="flex gap-3  w-[15%] h-14 sm:h-32 md:h-40 lg:h-48 xl:h-56">
          <img className="flex-shrink-0 w-full h-full" src="https://cdn-hjokj.nitrocdn.com/xKvPrJeRKcMfBVHKpjbxbYMvqmxtHXge/assets/images/optimized/rev-0a84b58/www.apptunix.com/wp-content/uploads/2023/09/anoukin.svg" alt="carousel 2" />
          <img className="flex-shrink-0 w-full h-full" src="https://cdn-hjokj.nitrocdn.com/xKvPrJeRKcMfBVHKpjbxbYMvqmxtHXge/assets/images/optimized/rev-0a84b58/www.apptunix.com/wp-content/uploads/2023/09/chommiebite.svg" alt="carousel 2" />
          <img className="flex-shrink-0 w-full h-full" src="https://cdn-hjokj.nitrocdn.com/xKvPrJeRKcMfBVHKpjbxbYMvqmxtHXge/assets/images/optimized/rev-0a84b58/www.apptunix.com/wp-content/uploads/2023/09/leave.svg" alt="carousel 2" />
          <img className="flex-shrink-0 w-full h-full" src="https://cdn-hjokj.nitrocdn.com/xKvPrJeRKcMfBVHKpjbxbYMvqmxtHXge/assets/images/optimized/rev-0a84b58/www.apptunix.com/wp-content/uploads/2023/09/mot2-1.svg" alt="carousel 2" />
          <img className="flex-shrink-0 w-full h-full" src="https://cdn-hjokj.nitrocdn.com/xKvPrJeRKcMfBVHKpjbxbYMvqmxtHXge/assets/images/optimized/rev-0a84b58/www.apptunix.com/wp-content/uploads/2023/09/3rd_10.svg" alt="carousel 2" />
          <img className="flex-shrink-0 w-full h-full" src="https://cdn-hjokj.nitrocdn.com/xKvPrJeRKcMfBVHKpjbxbYMvqmxtHXge/assets/images/optimized/rev-0a84b58/www.apptunix.com/wp-content/uploads/2023/09/binge.svg" alt="carousel 2" />
          <img className="flex-shrink-0 w-full h-full" src="https://cdn-hjokj.nitrocdn.com/xKvPrJeRKcMfBVHKpjbxbYMvqmxtHXge/assets/images/optimized/rev-0a84b58/www.apptunix.com/wp-content/uploads/2023/09/vrbo.svg" alt="carousel 2" />
          <img className="flex-shrink-0 w-full h-full" src="https://cdn-hjokj.nitrocdn.com/xKvPrJeRKcMfBVHKpjbxbYMvqmxtHXge/assets/images/optimized/rev-0a84b58/www.apptunix.com/wp-content/uploads/2023/09/wingmen.svg" alt="carousel 2" />
          <img className="flex-shrink-0 w-full h-full" src="https://cdn-hjokj.nitrocdn.com/xKvPrJeRKcMfBVHKpjbxbYMvqmxtHXge/assets/images/optimized/rev-0a84b58/www.apptunix.com/wp-content/uploads/2023/09/cure.svg" alt="carousel 2" />
          <img className="flex-shrink-0 w-full h-full" src="https://cdn-hjokj.nitrocdn.com/xKvPrJeRKcMfBVHKpjbxbYMvqmxtHXge/assets/images/optimized/rev-0a84b58/www.apptunix.com/wp-content/uploads/2023/09/3rd_11.svg" alt="carousel 2" />
          <img className="flex-shrink-0 w-full h-full" src="https://cdn-hjokj.nitrocdn.com/xKvPrJeRKcMfBVHKpjbxbYMvqmxtHXge/assets/images/optimized/rev-0a84b58/www.apptunix.com/wp-content/uploads/2023/09/mcd.svg" alt="carousel 2" />
          <img className="flex-shrink-0 w-full h-full" src="https://cdn-hjokj.nitrocdn.com/xKvPrJeRKcMfBVHKpjbxbYMvqmxtHXge/assets/images/optimized/rev-0a84b58/www.apptunix.com/wp-content/uploads/2023/09/3rd_4.svg" alt="carousel 2" />

        </div>
      </motion.div>

      <motion.div
        className="flex mt-4"
        variants={slideVariantsLeftThirdCarousel}
        animate="animate"
      >
        <div className="flex gap-3 w-[15%] h-14 sm:h-32 md:h-40 lg:h-48 xl:h-56">
          <img className="flex-shrink-0 w-full h-full" src="https://cdn-hjokj.nitrocdn.com/xKvPrJeRKcMfBVHKpjbxbYMvqmxtHXge/assets/images/optimized/rev-0a84b58/www.apptunix.com/wp-content/uploads/2023/09/expoeats.svg" alt="carousel 3" />
          <img className="flex-shrink-0 w-full h-full" src="https://cdn-hjokj.nitrocdn.com/xKvPrJeRKcMfBVHKpjbxbYMvqmxtHXge/assets/images/optimized/rev-0a84b58/www.apptunix.com/wp-content/uploads/2023/09/asana.svg" alt="carousel 3" />
          <img className="flex-shrink-0 w-full h-full" src="https://cdn-hjokj.nitrocdn.com/xKvPrJeRKcMfBVHKpjbxbYMvqmxtHXge/assets/images/optimized/rev-0a84b58/www.apptunix.com/wp-content/uploads/2023/09/animl.svg" alt="carousel 2" />
          <img className="flex-shrink-0 w-full h-full" src="https://cdn-hjokj.nitrocdn.com/xKvPrJeRKcMfBVHKpjbxbYMvqmxtHXge/assets/images/optimized/rev-0a84b58/www.apptunix.com/wp-content/uploads/2023/09/mcd.svg" alt="carousel 3" />
          <img className="flex-shrink-0 w-full h-full" src="https://cdn-hjokj.nitrocdn.com/xKvPrJeRKcMfBVHKpjbxbYMvqmxtHXge/assets/images/optimized/rev-0a84b58/www.apptunix.com/wp-content/uploads/2023/09/cure.svg" alt="carousel 3" />
          <img className="flex-shrink-0 w-full h-full" src="https://cdn-hjokj.nitrocdn.com/xKvPrJeRKcMfBVHKpjbxbYMvqmxtHXge/assets/images/optimized/rev-0a84b58/www.apptunix.com/wp-content/uploads/2023/09/3rd_11.svg" alt="carousel 3" />
          <img className="flex-shrink-0 w-full h-full" src="https://cdn-hjokj.nitrocdn.com/xKvPrJeRKcMfBVHKpjbxbYMvqmxtHXge/assets/images/optimized/rev-0a84b58/www.apptunix.com/wp-content/uploads/2023/09/3rd_3.svg" alt="carousel 3" />
          <img className="flex-shrink-0 w-full h-full" src="https://cdn-hjokj.nitrocdn.com/xKvPrJeRKcMfBVHKpjbxbYMvqmxtHXge/assets/images/optimized/rev-0a84b58/www.apptunix.com/wp-content/uploads/2023/09/3rd_4.svg" alt="carousel 3" />
          <img className="flex-shrink-0 w-full h-full" src="https://cdn-hjokj.nitrocdn.com/xKvPrJeRKcMfBVHKpjbxbYMvqmxtHXge/assets/images/optimized/rev-0a84b58/www.apptunix.com/wp-content/uploads/2023/09/3rd_6.svg" alt="carousel 3" />
          <img className="flex-shrink-0 w-full h-full" src="https://cdn-hjokj.nitrocdn.com/xKvPrJeRKcMfBVHKpjbxbYMvqmxtHXge/assets/images/optimized/rev-0a84b58/www.apptunix.com/wp-content/uploads/2023/09/chommiebite.svg" alt="carousel 3" />
          <img className="flex-shrink-0 w-full h-full" src="https://cdn-hjokj.nitrocdn.com/xKvPrJeRKcMfBVHKpjbxbYMvqmxtHXge/assets/images/optimized/rev-0a84b58/www.apptunix.com/wp-content/uploads/2023/09/vrbo.svg" alt="carousel 3" />
          <img className="flex-shrink-0 w-full h-full" src="https://cdn-hjokj.nitrocdn.com/xKvPrJeRKcMfBVHKpjbxbYMvqmxtHXge/assets/images/optimized/rev-0a84b58/www.apptunix.com/wp-content/uploads/2023/09/3rd_10.svg" alt="carousel 3" />
          <img className="flex-shrink-0 w-full h-full" src="https://cdn-hjokj.nitrocdn.com/xKvPrJeRKcMfBVHKpjbxbYMvqmxtHXge/assets/images/optimized/rev-0a84b58/www.apptunix.com/wp-content/uploads/2023/09/3rd_9.svg" alt="carousel 3" />
          
          
        </div>

      </motion.div>
    </div>
    </div>
  );
};

export default Animation;