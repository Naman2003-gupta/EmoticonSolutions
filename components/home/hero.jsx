"use client";

import { FaCheck } from "react-icons/fa";
import Button from '../buttons/button';
import { useRouter } from 'next/navigation';
import { motion, useAnimation } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

const Hero = () => {
  const router = useRouter();
  const leftControls = useAnimation();
  const rightControls = useAnimation();

  const [isLeftVisible, setIsLeftVisible] = useState(false);
  const [isRightVisible, setIsRightVisible] = useState(false);

  // Refs for the sections
  const leftRef = useRef(null);
  const rightRef = useRef(null);

  // Intersection Observer to detect visibility
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.1,
    };

    const leftObserver = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsLeftVisible(true);
      }
    }, observerOptions);

    const rightObserver = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsRightVisible(true);
      }
    }, observerOptions);

    if (leftRef.current) {
      leftObserver.observe(leftRef.current);
    }
    if (rightRef.current) {
      rightObserver.observe(rightRef.current);
    }

    return () => {
      if (leftRef.current) {
        leftObserver.unobserve(leftRef.current);
      }
      if (rightRef.current) {
        rightObserver.unobserve(rightRef.current);
      }
    };
  }, []);

  // Animate sections when they come into view
  useEffect(() => {
    if (isLeftVisible) {
      leftControls.start({ x: 0, opacity: 1, transition: { duration: 0.5 } });
    }
    if (isRightVisible) {
      rightControls.start({ x: 0, opacity: 1, transition: { duration: 0.5, delay: 0.1 } });
    }
  }, [isLeftVisible, isRightVisible, leftControls, rightControls]);

  // Handle button click to navigate to /about
  const handleClick = () => {
    router.push('/aboutUs');
  };

  return (
    <div className="h-full flex flex-col-reverse md:flex-row items-center justify-between w-full overflow-hidden">
   
      <motion.div
        ref={leftRef}
        className="w-full h-[45%] md:h-full md:w-1/2  flex flex-col gap-3 md:gap-7 px-5 py-4"
        initial={{ x: -200, opacity: 0 }}
        animate={leftControls}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
      
        <div className="flex items-center gap-2">
   
          <div className="bg-[#ffab00] p-2 rounded-full">
            <FaCheck className="w-4 h-4 text-white" />
          </div>
          <p className="text-lg font-semibold">Mobile App Development Agency</p>
        </div>

  
        <h1 className="text-3xl md:text-6xl font-bold">
          We are available for <span className="text-[#ffab00]">Developement</span>
        </h1>

  
        <p className="mt-4 text-[3vw] md:text-[1.5vw] leading-relaxed">
        At our Mobile App development agency, we specialize in creating custom websites and apps that are fast, responsive, and visually stunning. We focus on delivering seamless user experiences and scalable solutions tailored to your business needs.
        </p>

        <div className="w-full md:w-1/2">
          <Button
            size="py-2 px-4 text-lg"
            name="Get Started"
            onClick={handleClick}
          />
        </div>

      </motion.div>


      <motion.div
        ref={rightRef}
        className="w-full h-[55%] md:w-1/2 md:h-full flex justify-center items-center overflow-hidden"
        initial={{ x: 200, opacity: 0 }}
        animate={rightControls}
        transition={{ duration: 0.5, ease: "easeOut", delay: 0.1 }}
      >
        <img
          src="/home/hero.png"
          alt="Right Side Image"
          className="max-w-full object-cover"
          style={{
            animation: 'float 3s ease-in-out infinite',
          }}
        />
      </motion.div>

   
      <style jsx>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }
      `}</style>
    </div>
  );
};

export default Hero;