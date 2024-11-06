"use client";
import { useEffect, useState } from 'react';
import { FaGraduationCap, FaCode, FaDatabase, FaGlobe, FaServer, FaShieldAlt } from 'react-icons/fa';
import { motion, useAnimation } from 'framer-motion';

const cardData = [
  { icon: <FaGraduationCap />, title: 'Web Development', color: '#00abf0', description: 'Our agency excels in crafting stunning and functional websites.' },
  { icon: <FaGlobe />, title: 'UI/UX Design', color: '#f06529', description: 'We specialize in creating intuitive and engaging interfaces.' },
  { icon: <FaCode />, title: 'Digital Marketing', color: '#fdd634', description: 'Our digital marketing strategies are designed to increase your online visibility.' },
  { icon: <FaServer />, title: 'Backend Development', color: '#6caa48', description: 'We create powerful backend systems that support your web applications.' },
  { icon: <FaDatabase />, title: 'Database Management', color: '#01041d', description: 'Our database management services ensure your data is well-organized and secure.' },
  { icon: <FaShieldAlt />, title: 'Security Solutions', color: '#484c89', description: 'We provide comprehensive security solutions to safeguard your digital assets.' },
];

const About = () => {
  const [currentIcon, setCurrentIcon] = useState(cardData[0]?.icon || null);
  const controls = useAnimation();

  useEffect(() => {
    const handleScroll = () => {
      const bar = document.querySelector('.timeline-bar');
      const indicator = document.querySelector('.indicator');
      const scrollHeight = document.documentElement.scrollHeight;
      const clientHeight = window.innerHeight; 
      const scrollTop = window.scrollY;

      const offset = 1350; 
      const scrollPercent = ((scrollTop - offset) / (scrollHeight - clientHeight - offset)) * 400;
      const boundedScrollPercent = Math.max(0, Math.min(100, scrollPercent));
      const numCards = cardData.length;
      const index = Math.floor(boundedScrollPercent / (100 / numCards));

      setCurrentIcon(cardData[Math.min(index, numCards - 1)]?.icon || null);

      if (bar) {
        bar.style.height = `${boundedScrollPercent}%`; 
      }

      if (indicator) {
        const barHeight = bar.getBoundingClientRect().height;
        const maxIndicatorTop = barHeight - indicator.clientHeight;
        indicator.style.top = `${Math.min(maxIndicatorTop, barHeight)}px`; 
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    controls.start({ opacity: 1, x: 0, transition: { duration: 0.6 } });
  }, [controls]);

  return (
    <div className="text-white mt-[3vw] relative">
        <div  className="pb-[2vw] text-center">
      <h2 className="font-medium text-[3vh] md:text-[4vw] text-black">
       What We <span className="text-[#ffab00]">Offer</span>
      </h2>
    </div>
      <div className="relative max-w-4xl mx-auto z-10">
        {/* For md and above */}
        <div className="hidden md:flex relative flex-col items-center">
          {/* Vertical Bar */}
          <div className="absolute timeline-bar bg-[#00abf0] w-[4px] top-0 left-1/2 transform -translate-x-1/2" style={{ height: '0%' }}></div>

          {/* Indicator */}
          <div className="absolute indicator w-12 h-12 rounded-full bg-[#ffa500] left-1/2 transform -translate-x-1/2 z-20 flex items-center justify-center" style={{ top: '0' }}>
            <div className="text-2xl" style={{ color: '#fff' }}>
              {currentIcon}
            </div>
          </div>

          {/* Card Container */}
          <div className="w-full">
            {cardData.map((card, index) => (
              <motion.div
                key={index}
                className={`relative py-4 flex items-center card ${index % 2 === 0 ? 'justify-start' : 'justify-end'} transition-transform duration-300 transform hover:scale-105 hover:cursor-pointer`}
                initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
                animate={controls}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div
                  className={`text-box bg-gray-100 text-black px-[2vw] py-[1vw] rounded-lg border-[${card.color}] w-64 h-auto flex flex-col items-center justify-center gap-4 transition-all duration-300 ease-in-out hover:bg-[#ffab00] hover:text-white hover:shadow-[0_8px_24px_rgba(0,0,255,0.5)]`}
                >
                  {/* Icon */}
                  <div className="flex items-center justify-center text-4xl" style={{ color: card.color }}>
                    {card.icon}
                  </div>
                  {/* Content */}
                  <div className="text-center">
                    <h2 className={`text-[${card.color}] text-xl font-bold mb-2`}>{card.title}</h2>
                    <p>{card.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* For sm view */}
        <div className="flex flex-row md:hidden">
          {/* Timeline Bar on Left */}
          <div className="timeline-bar bg-[#00abf0] w-[4px] h-full mt-8 hidden "></div>

          {/* Cards on the Right */}
          <div className="flex flex-col w-full">
            {cardData.map((card, index) => (
              <motion.div
                key={index}
                className="py-4 flex items-center transition-transform duration-300 transform hover:scale-105 hover:cursor-pointer"
                initial={{ opacity: 0, x: 100 }}
                animate={controls}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className={`text-box bg-gray-100 text-black rounded-lg border-[${card.color}] w-full flex flex-col items-center justify-center gap-4 transition-all duration-300 ease-in-out hover:bg-[#ffab00] hover:text-white`}>
                  {/* Icon */}
                  <div className="flex items-center justify-center text-4xl" style={{ color: card.color }}>
                    {card.icon}
                  </div>
                  {/* Content */}
                  <div className="text-center">
                    <h2 className={`text-[${card.color}] text-xl font-bold mb-2`}>{card.title}</h2>
                    <p>{card.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;




