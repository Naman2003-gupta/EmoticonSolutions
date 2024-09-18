import React from 'react';
import { motion } from 'framer-motion';

function JourneyCard({ year, title, status, iconSrc }) {
    return (
        <motion.div
            className="bg-black text-white p-[1vw] rounded-[5vw] flex flex-col items-start space-y-2 group"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            whileHover={{ scale: 1.05 }}
        >
            {/* Circle Icon */}
            <motion.div
                className="flex items-center justify-center h-[4vw] w-[4vw] border border-solid bg-transparent border-white rounded-full group-hover:border-[#FFAB00] group-hover:border-[0.2vw]"
                initial={{ rotate: 0 }}
                whileHover={{ rotate: 360 }}
                transition={{ duration: 1 }}
            >
                <div className="h-[1vw] w-[1vw] bg-white rounded-full group-hover:bg-[#FFAB00]"></div>
            </motion.div>

            {/* Year */}
            <div className="text-gray-500 text-2xl font-bold">{year}</div>

            {/* Title */}
            <h2 className="text-2xl font-bold">{title}</h2>

            {/* Status */}
            <h3 className="text-lg font-semibold">{status}</h3>

            {/* Rocket Animation */}
            <div className="bg-white p-2 rounded-full w-full h-[5vw] flex items-center justify-center overflow-hidden">
                <motion.div
                    className="w-[4vw] h-[2vw]"
                    initial={{ x: -200 }}
                    animate={{ x: 200 }}
                    transition={{ repeat: Infinity, duration: 5, ease: "linear" }}
                >
                    <img src={iconSrc} alt="rocket icon" className="w-[4vw] h-[2vw]" />
                </motion.div>
            </div>
        </motion.div>
    );
}

export default JourneyCard;
