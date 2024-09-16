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
    router.push('/about');
  };

  return (
    <div className="z-20 border bg-black h-auto flex flex-col-reverse md:flex-row items-center justify-between w-full">
      {/* Left Section */}
      <motion.div
        ref={leftRef}
        className="w-full md:w-1/2 p-4 flex flex-col gap-3 h-auto md:gap-7"
        initial={{ x: -200, opacity: 0 }}
        animate={leftControls}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        {/* Tick Icon and Top Text */}
        <div className="flex items-center gap-2">
          {/* Icon inside a small circle with background color */}
          <div className="bg-[#ffab00] p-2 rounded-full">
            <FaCheck className="w-4 h-4 text-white" />
          </div>
          <p className="text-lg font-semibold">InnoHub Marketing Agency</p>
        </div>

        {/* Heading */}
        <h1 className="text-3xl md:text-6xl font-bold">
          We are available for <span className="text-[#ffab00]">Marketing</span>
        </h1>

        {/* Paragraph */}
        <p className="mt-4 text-[3vw] md:text-[1.5vw] leading-relaxed">
          This is a paragraph that spans multiple lines. It will be responsive and adapt to various screen sizes. The text size will adjust to ensure readability across devices.
        </p>

        <div className="w-1/2 md:w-1/4">
          <Button
            size="px-4 py-2 text-lg"
            name="Get Started"
            onClick={handleClick}
          />
        </div>
      </motion.div>

      {/* Right Section */}
      <motion.div
        ref={leftRef}
        className="z-10 relative border bg-black w-full md:w-1/2 p-4 flex justify-center items-center"
        initial={{ x: 200, opacity: 0 }}
        
        animate={rightControls}
        transition={{ duration: 0.5, ease: "easeOut", delay: 0.1 }}
      >
        <img
          src="/home/hero.png"
          alt="Right Side Image"
          className="relative  max-w-full h-fit object-cover"
          style={{
            animation: 'float 3s ease-in-out infinite',
          }}
        />
      </motion.div>

      {/* Inline keyframes using JSX style prop */}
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
