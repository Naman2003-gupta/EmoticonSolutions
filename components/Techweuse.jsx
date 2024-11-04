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
        {/* <h1 className="text-4xl font-bold text-center mb-8">Technologies We Use</h1> */}
        <h1 className="text-4xl font-bold text-center mb-8">Who We Work For</h1>
    <div className="overflow-hidden w-screen">
      <motion.div
        className="flex"
        variants={slideVariantsLeft}
        animate="animate"
      >
        <div className="flex gap-3  w-[15%] h-14 sm:h-32 md:h-40 lg:h-48 xl:h-56">
        <img className="flex-shrink-0 w-full h-full" src="https://cdn-hjokj.nitrocdn.com/xKvPrJeRKcMfBVHKpjbxbYMvqmxtHXge/assets/images/optimized/rev-0a84b58/www.apptunix.com/wp-content/uploads/2023/09/expoeats.svg" alt="Carousal 1" />
          <img className="flex-shrink-0 w-full h-full" src="/images/Gardein.png" alt="Carousal 2" />
          <img className="flex-shrink-0 w-full h-full" src="/images/cgi.png" alt="Carousel 3" />
          <img className="flex-shrink-0 w-full h-full" src="/images/KOTN.png" alt="carousel 4" />
          <img className="flex-shrink-0 w-full h-full" src="/images/Michaels.png" alt="carousel 5" />
          <img className="flex-shrink-0 w-full h-full" src="https://cdn-hjokj.nitrocdn.com/xKvPrJeRKcMfBVHKpjbxbYMvqmxtHXge/assets/images/optimized/rev-0a84b58/www.apptunix.com/wp-content/uploads/2023/09/3rd_3.svg" alt="Carousal 6" />
          <img className="flex-shrink-0 w-full h-full" src="/images/oakfort.png" alt="Carousal 7" />
          <img className="flex-shrink-0 w-full h-full" src="https://cdn-hjokj.nitrocdn.com/xKvPrJeRKcMfBVHKpjbxbYMvqmxtHXge/assets/images/optimized/rev-0a84b58/www.apptunix.com/wp-content/uploads/2023/09/3rd_4.svg" alt="Carousal 8" />
          <img className="flex-shrink-0 w-full h-full" src="https://cdn-hjokj.nitrocdn.com/xKvPrJeRKcMfBVHKpjbxbYMvqmxtHXge/assets/images/optimized/rev-0a84b58/www.apptunix.com/wp-content/uploads/2023/09/expoeats.svg" alt="Carousal 9" />
          <img className="flex-shrink-0 w-full h-full" src="https://cdn-hjokj.nitrocdn.com/xKvPrJeRKcMfBVHKpjbxbYMvqmxtHXge/assets/images/optimized/rev-0a84b58/www.apptunix.com/wp-content/uploads/2023/09/animl.svg" alt="Carousal 10" />
          <img className="flex-shrink-0 w-full h-full" src="/images/Telus.png" alt="Carousal 11" />
          <img className="flex-shrink-0 w-full h-full" src="images/DanDPak.png" alt="Carousal 12" />
          <img className="flex-shrink-0 w-full h-full" src="/images/KOTN.png" alt="Carousal 13" />



        </div>
      </motion.div>

      <motion.div
        className="flex mt-4"
        variants={slideVariantsRight}
        animate="animate"
      >
        <div className="flex gap-3  w-[15%] h-14 sm:h-32 md:h-40 lg:h-48 xl:h-56">
          <img className="flex-shrink-0 w-full h-full" src="https://cdn-hjokj.nitrocdn.com/xKvPrJeRKcMfBVHKpjbxbYMvqmxtHXge/assets/images/optimized/rev-0a84b58/www.apptunix.com/wp-content/uploads/2023/09/expoeats.svg" alt="carouse l " />
          <img className="flex-shrink-0 w-full h-full" src="https://cdn-hjokj.nitrocdn.com/xKvPrJeRKcMfBVHKpjbxbYMvqmxtHXge/assets/images/optimized/rev-0a84b58/www.apptunix.com/wp-content/uploads/2023/09/animl.svg" alt="carousel 2" />
          <img className="flex-shrink-0 w-full h-full" src="/images/cgi.png" alt="carousel 3" />
          <img className="flex-shrink-0 w-full h-full" src="/images/KOTN.png" alt="carousel 4" />
          <img className="flex-shrink-0 w-full h-full" src="/images/Michaels.png" alt="carousel 5" />
          <img className="flex-shrink-0 w-full h-full" src="/images/Gardein.png" alt="carousel 6" />
          <img className="flex-shrink-0 w-full h-full" src="/images/oakfort.png" alt="carousel 7" />
          <img className="flex-shrink-0 w-full h-full" src="/images/DanDPak.png" alt="carousel 8" />
          <img className="flex-shrink-0 w-full h-full" src="https://cdn-hjokj.nitrocdn.com/xKvPrJeRKcMfBVHKpjbxbYMvqmxtHXge/assets/images/optimized/rev-0a84b58/www.apptunix.com/wp-content/uploads/2023/09/cure.svg" alt="carousel 9" />
          <img className="flex-shrink-0 w-full h-full" src="https://cdn-hjokj.nitrocdn.com/xKvPrJeRKcMfBVHKpjbxbYMvqmxtHXge/assets/images/optimized/rev-0a84b58/www.apptunix.com/wp-content/uploads/2023/09/3rd_3.svg" alt="carousel 10" />
          <img className="flex-shrink-0 w-full h-full" src="/images/Telus.png" alt="carousel 11" />
          <img className="flex-shrink-0 w-full h-full" src="https://cdn-hjokj.nitrocdn.com/xKvPrJeRKcMfBVHKpjbxbYMvqmxtHXge/assets/images/optimized/rev-0a84b58/www.apptunix.com/wp-content/uploads/2023/09/3rd_4.svg" alt="carousel 12" />

        </div>
      </motion.div>

      <motion.div
        className="flex mt-4"
        variants={slideVariantsLeftThirdCarousel}
        animate="animate"
      >
        <div className="flex gap-3 w-[15%] h-14 sm:h-32 md:h-40 lg:h-48 xl:h-56">
          <img className="flex-shrink-0 w-full h-full" src="https://cdn-hjokj.nitrocdn.com/xKvPrJeRKcMfBVHKpjbxbYMvqmxtHXge/assets/images/optimized/rev-0a84b58/www.apptunix.com/wp-content/uploads/2023/09/expoeats.svg" alt="carousel 1" />
          <img className="flex-shrink-0 w-full h-full" src="https://cdn-hjokj.nitrocdn.com/xKvPrJeRKcMfBVHKpjbxbYMvqmxtHXge/assets/images/optimized/rev-0a84b58/www.apptunix.com/wp-content/uploads/2023/09/expoeats.svg" alt="carousel 2" />
          <img className="flex-shrink-0 w-full h-full" src="https://cdn-hjokj.nitrocdn.com/xKvPrJeRKcMfBVHKpjbxbYMvqmxtHXge/assets/images/optimized/rev-0a84b58/www.apptunix.com/wp-content/uploads/2023/09/animl.svg" alt="carousel 3" />
          <img className="flex-shrink-0 w-full h-full" src="/images/Telus.png" alt="carousel 4" />
          <img className="flex-shrink-0 w-full h-full" src="https://cdn-hjokj.nitrocdn.com/xKvPrJeRKcMfBVHKpjbxbYMvqmxtHXge/assets/images/optimized/rev-0a84b58/www.apptunix.com/wp-content/uploads/2023/09/cure.svg" alt="carousel 5" />
          <img className="flex-shrink-0 w-full h-full" src="https://cdn-hjokj.nitrocdn.com/xKvPrJeRKcMfBVHKpjbxbYMvqmxtHXge/assets/images/optimized/rev-0a84b58/www.apptunix.com/wp-content/uploads/2023/09/expoeats.svg" alt="carousel 6" />
          <img className="flex-shrink-0 w-full h-full" src="https://cdn-hjokj.nitrocdn.com/xKvPrJeRKcMfBVHKpjbxbYMvqmxtHXge/assets/images/optimized/rev-0a84b58/www.apptunix.com/wp-content/uploads/2023/09/3rd_3.svg" alt="carousel 7" />
          <img className="flex-shrink-0 w-full h-full" src="https://cdn-hjokj.nitrocdn.com/xKvPrJeRKcMfBVHKpjbxbYMvqmxtHXge/assets/images/optimized/rev-0a84b58/www.apptunix.com/wp-content/uploads/2023/09/3rd_4.svg" alt="carousel 8" />
          <img className="flex-shrink-0 w-full h-full" src="/images/cgi.png" alt="carousel 9" />
          <img className="flex-shrink-0 w-full h-full" src="images/DanDPak.png" alt="carousel 10" />
          <img className="flex-shrink-0 w-full h-full" src="https://cdn-hjokj.nitrocdn.com/xKvPrJeRKcMfBVHKpjbxbYMvqmxtHXge/assets/images/optimized/rev-0a84b58/www.apptunix.com/wp-content/uploads/2023/09/3rd_4.svg" alt="carousel 11" />
          <img className="flex-shrink-0 w-full h-full" src="/images/KOTN.png" alt="carousel 12" />
          <img className="flex-shrink-0 w-full h-full" src="https://cdn-hjokj.nitrocdn.com/xKvPrJeRKcMfBVHKpjbxbYMvqmxtHXge/assets/images/optimized/rev-0a84b58/www.apptunix.com/wp-content/uploads/2023/09/3rd_9.svg" alt="carousel 13" />
          
          
        </div>

      </motion.div>
    </div>
    </div>
  );
};

export default Animation;