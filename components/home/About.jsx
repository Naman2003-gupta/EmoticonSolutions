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
  const [currentCards, setCurrentCards] = useState([]);
  const controls = useAnimation();

  useEffect(() => {
    const handleScroll = () => {
      const bar = document.querySelector('.timeline-bar');
      const indicator = document.querySelector('.indicator');
      const scrollHeight = document.documentElement.scrollHeight;
      const clientHeight = document.documentElement.clientHeight;
      const scrollTop = window.scrollY || window.pageYOffset;

      // Calculate the percentage of scroll
      const scrollPercent = (scrollTop / (scrollHeight - clientHeight)) * 100;
      bar.style.height = `${scrollPercent}%`;

      // Calculate which cards are currently in view
      const cardElements = document.querySelectorAll('.card');
      let newCurrentCards = [];
      cardElements.forEach((card, index) => {
        const rect = card.getBoundingClientRect();
        if (rect.top <= clientHeight / 2 && rect.bottom >= clientHeight / 2) {
          newCurrentCards.push(index);
        }
      });

      setCurrentCards(newCurrentCards);

      // Adjust the position of the indicator
      const barHeight = bar.clientHeight;
      const numCards = cardElements.length;
      const indicatorHeight = barHeight / numCards;
      const lastCardIndex = newCurrentCards[newCurrentCards.length - 1];
      const indicatorPosition = indicatorHeight * (lastCardIndex + 1);
      indicator.style.top = `${indicatorPosition}px`;
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    controls.start({ opacity: 1, x: 0, transition: { duration: 0.6 } });
  }, [controls]);

  return (
    <div className="text-white mt-20 relative">
      {/* Parallax Background */}
      {/* Uncomment if you want to use a parallax background */}
      {/* <div className="absolute inset-0 bg-[url('https://img.freepik.com/free-vector/city-space-scene_1308-31586.jpg?t=st=1726434805~exp=1726438405~hmac=b91368db2f5579e07482f0c6b87d2f7a4cf8f1c6cbb4b7740a017f0399bc46ee&w=1060')] bg-cover bg-fixed bg-center parallax-background"></div> */}

      <div className="relative max-w-4xl mx-auto z-10">
        <div className="relative flex flex-col items-center">
          {/* Vertical Bar */}
          <div className="absolute timeline-bar bg-[#00abf0] w-[4px] top-0 left-1/2 transform -translate-x-1/2"></div>

          {/* Indicator */}
          <div className="absolute indicator bg-[#00abf0] w-4 h-4 rounded-full left-1/2 transform -translate-x-1/2 z-20"></div>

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
                  className={`text-box bg-gray-100 text-black rounded-lg border-[${card.color}] w-64 h-64 flex flex-col items-center justify-center gap-4 transition-all duration-300 ease-in-out hover:bg-[#ffab00] hover:text-white hover:shadow-[0_8px_24px_rgba(0,0,255,0.5)]`}
                >
                  {/* Icon */}
                  <div
                    className="flex items-center justify-center text-4xl"
                    style={{ color: card.color }}
                  >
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

      <style jsx>{`
        .parallax-background {
          height: 100%;
          width: 100%;
          background-attachment: fixed;
          background-color: rgba(255, 255, 255, 0.5);
          background-blend-mode: overlay;
        }
      `}</style>
    </div>
  );
};

export default About;
