"use client";
import React, { useEffect, useState } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import Card from '../Card';
import Button from '../buttons/button';
import ContactForm from '../contactForm/ContactFormModal'

const cardData = [
  { icon: 'FaRocket', heading: 'Optimized Growth', description: 'Our solutions scale with your business, ensuring consistent performance.' },
  { icon: 'FaTools', heading: 'Customizable Solutions', description: 'Tailor-made solutions to fit your unique business needs.' },
  { icon: 'FaMobileAlt', heading: 'Responsive Design', description: 'Adapts seamlessly to any device for optimal user experience.' },
  { icon: 'FaChartLine', heading: 'Scalable Solutions', description: 'Solutions that grow with your business demands.' },
  { icon: 'FaSyncAlt', heading: 'Dynamic Approach', description: 'Flexible and adaptable to meet evolving needs.' },
  { icon: 'FaPencilRuler', heading: 'Pixel-Perfect Precision', description: 'Designs crafted with meticulous attention to detail.' },
];

const Features = () => {
  const [number, setNumber] = useState(200);
  const [hover, setHover] = useState(false);
  const controls = useAnimation();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { ref, inView } = useInView({ triggerOnce: true });

  const open = () => {
    console.log("------------------------------------------open clicked-------------------------------")
    setIsModalOpen(true);
  }

  const close = () => {
    setIsModalOpen(false);
  }

  const startCountAnimation = () => {
    const start = 200;
    const end = 280;
    const duration = 4000;
    const incrementTime = 50;
    const incrementAmount = (end - start) / (duration / incrementTime);

    const interval = setInterval(() => {
      setNumber((prevNumber) => {
        if (prevNumber >= end) {
          clearInterval(interval);
          return end;
        }
        return Math.ceil(prevNumber + incrementAmount);
      });
    }, incrementTime);

    return () => clearInterval(interval);
  };

  useEffect(() => {
    startCountAnimation();
  }, []);

  useEffect(() => {
    if (hover) {
      startCountAnimation();
    } else {
      setNumber(200);
    }
  }, [hover]);

  useEffect(() => {
    if (inView) {
      controls.start({ opacity: 1, x: 0 });
    } else {
      controls.start({ opacity: 0, x: -100 });
    }
  }, [inView, controls]);

  useEffect(() => {
    const keyframes = `
      @keyframes snatchLeft {
        0% { transform: translateX(0); }
        100% { transform: translateX(-10px); }
      }
      @keyframes snatchUp {
        0% { transform: translateY(0); }
        100% { transform: translateY(-10px); }
      }
      @keyframes snatchRight {
        0% { transform: translateX(0); }
        100% { transform: translateX(10px); }
      }
      .card-hover-left:hover {
        animation: snatchLeft 0.3s ease-in-out;
        background-color: #ffab00;
        color: #1992B2;
      }
      .card-hover-up:hover {
        animation: snatchUp 0.3s ease-in-out;
        background-color: #ffab00;
        color: #1992B2;
      }
      .card-hover-right:hover {
        animation: snatchRight 0.3s ease-in-out;
        background-color: #ffab00;
        color: #1992B2;
      }
    `;

    const style = document.createElement('style');
    style.innerHTML = keyframes;
    document.head.appendChild(style);

    return () => {
      document.head.removeChild(style);
    };
  }, []);

  const handleClick = () => {
    navigate
  };

  return (
    <div className="flex static z-0 flex-col-reverse md:flex-row overflow-hidden p-[1vw] pb-[4vw]">
      <motion.div
        className="flex flex-col md:w-3/5 w-full gap-4"
        initial={{ opacity: 0, x: -100 }}
        animate={{ opacity: inView ? 1 : 0, x: inView ? 0 : -100 }}
        transition={{ duration: 0.6 }}
        ref={ref}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {cardData.map((card, index) => {
            const hoverAnimationClass = index % 3 === 0 ? 'card-hover-left' : index % 3 === 1 ? 'card-hover-up' : 'card-hover-right';
            return (
              <Card
                key={index}
                hoverClass={hoverAnimationClass}
                icon={card.icon}
                heading={card.heading}
                description={card.description}
              />
            );
          })}
        </div>
      </motion.div>

      <motion.div
        className="md:w-2/5 w-full p-3 flex flex-col justify-center"
        initial={{ opacity: 0, x: 100 }}
        animate={{ opacity: inView ? 1 : 0, x: inView ? 0 : 100 }}
        transition={{ duration: 0.6 }}
      >
        <div
          className="flex justify-around flex-col sm:mb-[12vw] md:mb-[12vw] lg:mb-[3vw]"
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
        >
          <h2 className="text-[4vw] sm:text-[3vw] md:text-[2.5vw] lg:text-[2vw] font-bold">
            Crafting Tomorrow&apos;s <span className="text-[#ffab00]">Digital</span> Solutions
          </h2>
          <p className=" text-[3vw] sm:text-[2vw] md:text-[1.5vw] lg:text-[1vw] leading-relaxed">
            We deliver pixel-perfect, responsive, and scalable solutions that streamline your digital presence. Our dynamic approach ensures every project is optimized for growth, performance, and creativity.
          </p>
          <div className="w-full md:w-1/2 pt-3">
            <Button size="py-2 px-4 text-lg" name="Contact Us" onClick={open} />
          </div>
        </div>

        <div className="hidden md:flex flex-col items-center justify-center p-[0.8vw] bg-gray-200 rounded-lg shadow-lg cursor-pointer">
          <div className="text-[2vw] md:text-[2.5vw] lg:text-[3vw] font-bold text-[#1992B2] mb-1">
            {number}
          </div>
          <p className="text-[1.5vw] md:text-[2vw] lg:text-[2.5vw] text-gray-700 font-semibold">Projects Completed</p>
        </div>
      </motion.div>
      <ContactForm isModalOpen={isModalOpen} setIsModalOpen={setIsModalOpen} />
    </div>
  );
};

export default Features;
