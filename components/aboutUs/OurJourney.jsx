import { useState, useEffect } from "react";
import Button from '../buttons/button';
import ReactCurvedText from 'react-curved-text';
import JouneyCard from "./JouneyCard";



const cardData = [
    { year: '2013', title: 'Code Brew', status: 'Launched',},
    { year: '2015', title: 'SkyLine', status: 'Started',},
    { year: '2018', title: 'MoonBase', status: 'Deployed',},
    { year: '2021', title: 'AstroTech', status: 'In Progress',},
    { year: '2021', title: 'AstroTech', status: 'In Progress',},
    { year: '2021', title: 'AstroTech', status: 'In Progress',},
];



function Temp() {
    const [angle, setAngle] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setAngle((prevAngle) => (prevAngle + 1) % 360);
        }, 25);

        return () => clearInterval(interval);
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
                    <div className="w-1/3 h-full hidden lg:block">
                        <div className="h-full w-full flex justify-end">
                            <div className="relative h-full w-full flex justify-center items-center">
                                <div className={`w-[16vw] h-[16vw] border-[0.25vw] rounded-full border-dashed border-gray-500 flex items-center justify-center`}
                                    style={{ transform: `rotate(${angle}deg)` }}>
                                    <div className="w-[14vw] h-[14vw] rounded-full bg-[#FFAB00] flex items-center justify-center ">
                                        <ReactCurvedText
                                            width={"13vw"}
                                            height={"13vw"}
                                            cx={100}
                                            cy={100}
                                            rx={85}
                                            ry={85}
                                            startOffset={10}
                                            reversed={true}
                                            text={`react-curved-text${"\u00A0".repeat(10)}react-curved-text`}
                                            textProps={{ style: { fontSize: 25 } }}
                                            textPathProps={null}
                                            tspanProps={null}
                                            ellipseProps={null}
                                            svgProps={null}
                                        />
                                    </div>
                                </div>
                                <div className="absolute w-[10vw] h-[10vw] rounded-full bg-black flex items-center justify-center text-[4vw] text-center font-bold">
                                    7
                                </div>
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
