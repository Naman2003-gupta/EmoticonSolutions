import { useState, useEffect } from "react";
import Button from '../buttons/button';
import ReactCurvedText from 'react-curved-text';
import JouneyCard from "./JouneyCard";



const cardData = [
    { year: '2022', title: 'Emoticon Solutions', status: 'Successfully Launched', iconSrc: "/images/rocket.png" },
    { year: '2023', title: 'Emoticon Solutions', status: 'Innovating New Horizons', iconSrc: "/images/rocket.png" },
    { year: '2024', title: 'Emoticon Solutions', status: 'Thriving and Expanding', iconSrc: "/images/rocket.png" },
];


function Temp() {
    const [angle, setAngle] = useState(0);
    const [dimensions, setDimensions] = useState({ width: 200, height: 200 });

    useEffect(() => {
        const interval = setInterval(() => {
            setAngle((prevAngle) => (prevAngle + 1) % 360);
        }, 40);

        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        const handleResize = () => {
            setDimensions({
                width: window.innerWidth, // Adjust this if needed
                height: window.innerHeight  // Adjust this if needed
            });
        };

        handleResize(); // Set initial dimensions
        window.addEventListener('resize', handleResize);

        return () => window.removeEventListener('resize', handleResize);
    }, []);

    return (
        <div className="text-white w-full h-full bg-black px-[10vw] flex items-center justify-center py-[5vw]">
            <div className="w-full h-full py-[1vw] flex flex-col gap-[2vw]">

                <div className="w-full h-1/3 md:flex-row flex flex-col gap-[7vw] md:gap-0">
                    <div className=" w-full md:w-2/3 flex flex-col items-center justify-center md:justify-start md:items-start">
                        <h2 className="text-[7vw] md:text-[2.1vw] font-bold mt-[2vw] md:mt-[1.2vw]">
                            Explore <span className="bg-[#FFAB00] rounded-lg px-[1vw] md:px-[0.4vw]">3 Years</span> Of
                        </h2>
                        <h2 className="text-[4vw] md:text-[2.1vw] font-bold mt-[0.4vw]">
                            Ideation. Innovation. Transformation
                        </h2>
                        <p className=" text-[3vw] md:text-[1.1vw] mt-[1vw] text-center">
                            Things have evolved quickly over the last decade, but there is one
                            thing that stayed
                        </p>
                        <p className="text-[3vw] md:text-[1.1vw] text-center">
                            the same- our aim to deliver transformative digital experiences.
                        </p>
                    </div>

                    {/* Text Circular Animation */}
                    <div className="w-full md:w-1/3 h-full items-center justify-center overflow-hidden">
                        <div className="w-full relative flex items-center justify-center h-[40vw] md:h-full scale-[250%] md:scale-100">
                            <div className={`w-[16vw] h-[16vw] border-[0.25vw] rounded-full border-dashed border-gray-500 flex items-center justify-center`}
                                style={{ transform: `rotate(${angle}deg)` }}>
                                <div style={{ width: '14vw', height: '14vw', position: 'relative' }} className="bg-[#FFAB00] rounded-full">
                                    <svg
                                        width="100%"
                                        height="100%"
                                        viewBox="0 0 100 100"
                                        xmlns="http://www.w3.org/2000/svg"
                                        style={{ position: 'absolute', top: 0, left: 0 }}
                                    >
                                        <defs>
                                            <path
                                                id="circlePath"
                                                d="M 50, 50
                                                m -35, 0
                                                a 35,35 0 1,1 70,0
                                                a 35,35 0 1,1 -70,0"
                                            />
                                        </defs>
                                        <text fill="#ffffff" fontSize="0.75em">
                                            <textPath href="#circlePath" startOffset="0%">
                                                {`Emoticon Solutions${"\u00A0".repeat(2)}Emoticon Solutions`}
                                            </textPath>
                                        </text>
                                    </svg>
                                </div>
                            </div>
                            <div className="absolute w-[8vw] h-[8vw] rounded-full bg-black flex items-center justify-center text-[5vw] text-center font-bold">
                                3
                            </div>
                        </div>
                    </div>
                </div>

                {/* Cards Section */}
                <div className="h-full w-full">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {cardData.map((card, index) => (
                            <JouneyCard
                                key={index}
                                year={card.year}
                                title={card.title}
                                status={card.status}
                                iconSrc={card.iconSrc}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Temp;
