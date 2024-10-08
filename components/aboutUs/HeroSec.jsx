import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

function useCountUp(start, end, duration) {
    const [count, setCount] = useState(start);

    useEffect(() => {
        let startTime;
        const step = timestamp => {
            if (!startTime) startTime = timestamp;
            const progress = timestamp - startTime;
            const progressPercentage = Math.min(progress / duration, 1);
            const currentCount = Math.floor(progressPercentage * (end - start) + start);
            setCount(currentCount);

            if (progressPercentage < 1) {
                requestAnimationFrame(step);
            }
        };

        requestAnimationFrame(step);
    }, [start, end, duration]);

    return count;
}

function HeroSec() {
    const stats = [
        { label: "Satisfied Clients", value: 9875 },
        { label: "Projects Launched", value: 7894 },
        { label: "Years Completed", value: 65 }
    ];

    const clientCount = useCountUp(0, stats[0].value, 2000);
    const projectCount = useCountUp(0, stats[1].value, 2000);
    const yearsCount = useCountUp(0, stats[2].value, 2000);

    // Animation variants for Framer Motion
    const sectionVariant = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { duration: 1 } }
    };

    const statHoverVariant = {
        hover: { scale: 1.2, transition: { type: "spring", stiffness: 300 } }
    };

    return (
        <motion.div 
            initial="hidden"
            animate="visible"
            variants={sectionVariant}
            className="px-[4vw] sm:px-[6vw]"
        >
            <div className="py-8 lg:py-16 px-2 sm:px-8">
                <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div className="relative w-full h-full">
                        <motion.img
                            src="https://codewithsadee.github.io/desinic/assets/images/about-banner.png"
                            alt="Person working at desk"
                            objectFit="cover"
                            className="rounded-lg"
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 1 }}
                        />
                    </div>
                    <div className="flex flex-col justify-center">
                        <h2 className="text-[6vw] sm:text-[4vw] lg:text-[3vw] font-bold mb-4 text-center lg:text-left leading-9 text-[#1F2470]">
                            Why Our <span className="text-[#FFAB00]">Agency</span>
                        </h2>
                        <div className="w-[20vw] sm:w-[15vw] h-[0.5vw] sm:h-[0.3vw] bg-gradient-to-r from-[#1F2470] to-[#FFAB00] mb-6 mx-auto lg:mx-0"></div>
                        <p className="text-gray-600 mb-4 text-center lg:text-left text-[4vw] sm:text-[2vw] lg:text-[1.2vw]">
                        At Emoticon, we don't just build websites—we craft digital experiences. As a team of passionate web development professionals, we bring creativity, expertise, and technical excellence to every project, ensuring that your brand makes a powerful impact online.
                        </p>
                        <p className="text-gray-600 mb-6 text-center lg:text-left text-[4vw] sm:text-[2vw] lg:text-[1.2vw]">
                        We understand that every business is unique. That’s why we offer custom web development solutions designed to meet your specific goals. 
                        </p>
                        <div className="flex justify-center lg:justify-start space-x-4 sm:space-x-8">
                            {stats.map((stat, index) => (
                                <motion.div
                                    key={index}
                                    className="text-center px-[1vw] py-[0.5vw]"
                                    variants={statHoverVariant}
                                    whileHover="hover"
                                >
                                    <h3 className="text-[6vw] sm:text-4xl font-bold text-[#FFAB00]">
                                        {index === 0 ? clientCount : index === 1 ? projectCount : yearsCount}
                                    </h3>
                                    <p className="text-[3.5vw] sm:text-lg text-[#1F2470] font-semibold">
                                        {stat.label}
                                    </p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}

export default HeroSec;
