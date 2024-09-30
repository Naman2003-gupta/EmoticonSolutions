import { useState, useEffect } from "react";
import Button from '../buttons/button';
import ReactCurvedText from 'react-curved-text';
import JouneyCard from "./JouneyCard";

const cardData = [
    { year: '2013', title: 'Code Brew', status: 'Launched' },
    { year: '2015', title: 'SkyLine', status: 'Started' },
    { year: '2018', title: 'MoonBase', status: 'Deployed' },
    { year: '2021', title: 'AstroTech', status: 'In Progress' },
    { year: '2021', title: 'AstroTech', status: 'In Progress' },
    { year: '2021', title: 'AstroTech', status: 'In Progress' },
];

function Temp() {
    const [angle, setAngle] = useState(0);
    const [dimensions, setDimensions] = useState({ width: 200, height: 200 });

    useEffect(() => {
        const interval = setInterval(() => {
            setAngle((prevAngle) => (prevAngle + 1) % 360);
        }, 45);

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
            <div className="w-full h-full py-[2vw] flex flex-col gap-[2vw]">

                <div className="h-1/3 flex">
                    <div className="w-2/3">
                        <Button size="px-[2vw] py-[0.5vw]" name="Contact us" />
                        <h2 className="text-[2.1vw] font-bold mt-[0.4vw]">
                            Explore <span className="bg-[#FFAB00] px-[0.4vw]">10 Years</span> Of
                        </h2>
                        <h2 className="text-[2.1vw] font-bold mt-[0.4vw]">
                            Ideation. Innovation. Transformation
                        </h2>
                        <p className="text-[1.1vw] mt-[1vw]">
                            Things have evolved quickly over the last decade, but there is one
                            thing that stayed
                        </p>
                        <p className="text-[1.1vw]">
                            the same- our aim to deliver transformative digital experiences.
                        </p>
                    </div>

                    {/* Text Circular Animation */}
                    <div className="w-1/3 h-full items-center justify-center">
                        <div className="relative flex items-center justify-center w-full h-full">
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
                                        <text fill="#ffffff" fontSize="0.8em">
                                            <textPath href="#circlePath" startOffset="0%">
                                                {`react-curved-text${"\u00A0".repeat(4)}react-curved-text`}
                                            </textPath>
                                        </text>
                                    </svg>
                                </div>
                            </div>
                            <div className="absolute w-[8vw] h-[8vw] rounded-full bg-black flex items-center justify-center text-[5vw] text-center font-bold">
                                7
                            </div>
                        </div>
                    </div>
                </div>

                {/* Cards Section */}
                <div className="h-screen w-full">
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
