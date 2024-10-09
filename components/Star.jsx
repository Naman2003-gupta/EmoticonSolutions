"use client";

import { useState, useEffect, useRef } from 'react';

function S3Card({ number, heading, description }) {
    const [currentNumber, setCurrentNumber] = useState(0);
    const cardRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setCurrentNumber(0); 
                    let start = 0;
                    const end = parseInt(number, 10);

                    const totalDuration = 1000;
                    const intervalTime = totalDuration / end;

                    const counter = setInterval(() => {
                        start += 1;
                        setCurrentNumber(start);
                        if (start === end) clearInterval(counter)
                    }, intervalTime);
                }
            },
            {
                threshold: 0.5,
            }
        );
        
        if (cardRef.current) {
            observer.observe(cardRef.current);
        }

        return () => {
            if (cardRef.current) {
                observer.unobserve(cardRef.current);
            }
        };
    }, [number]);

    return (
        <div ref={cardRef} className="w-full h-full">
            <div className="h-full w-full rounded-3xl bg-[#C2C1C1] flex flex-col items-center justify-center border-solid border-2 shadow-sm border-blue-400 
                p-8 xl:p-10">
                <h2 className="text-[5vw] sm:text-[3.5vw] lg:text-[2.5vw] xl:text-[2vw] font-bold text-blue-400">
                    {currentNumber} {heading}
                </h2>
                <p className="text-sm sm:text-base lg:text-lg xl:text-xl text-center">
                    {description}
                </p>
            </div>
        </div>
    );
}

export default S3Card;