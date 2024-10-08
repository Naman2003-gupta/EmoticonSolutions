import React, { useEffect, useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/swiper-bundle.css';
import 'swiper/css';
import 'swiper/css/pagination';
import { Pagination, Autoplay } from 'swiper/modules';

function OurTeam() {
    const [hrAnimated, setHrAnimated] = useState(false);
    const sectionRef = useRef(null);

    const clients = [
        { img: 'https://th.bing.com/th/id/OIP.5SvTNEacBHqDax8KkGovBQHaHa?w=194&h=194&c=7&r=0&o=5&dpr=1.5&pid=1.7', name: 'Mr. Mark', title: 'Entrepreneur', message: 'Calvin: You know sometimes when I\'m talking, my words can\'t keep up with my thoughts... I wonder why we think faster than we speak. Hobbes: Probably so we can think twice.' },
        { img: 'https://th.bing.com/th/id/OIP.hLTThhxHPeGqFQVjpD1-hwHaE8?w=291&h=194&c=7&r=0&o=5&dpr=1.5&pid=1.7', name: 'Mr. john', title: 'Entrepreneur', message: 'Calvin: You know sometimes when I\'m talking, my words can\'t keep up with my thoughts... I wonder why we think faster than we speak. Hobbes: Probably so we can think twice.' },
        { img: 'https://th.bing.com/th/id/OIP.s4egWxRrm3Y7KIBSlq2GfwHaJ4?w=150&h=187&c=7&r=0&o=5&dpr=1.5&pid=1.7', name: 'Mrs. Pooja', title: 'Entrepreneur', message: 'Calvin: You know sometimes when I\'m talking, my words can\'t keep up with my thoughts... I wonder why we think faster than we speak. Hobbes: Probably so we can think twice.' },
        { img: 'https://th.bing.com/th/id/OIP.T3xLSJSsfdbCpqKqcW6UmwHaLH?w=129&h=194&c=7&r=0&o=5&dpr=1.5&pid=1.7', name: 'Mr. Rohan', title: 'Entrepreneur', message: 'Calvin: You know sometimes when I\'m talking, my words can\'t keep up with my thoughts... I wonder why we think faster than we speak. Hobbes: Probably so we can think twice.' },
        { img: 'https://th.bing.com/th/id/OIP.5FPfXodfJd4SsfodY1oqggHaE7?w=292&h=187&c=7&r=0&o=5&dpr=1.5&pid=1.7', name: 'Mr. Raj Kumar', title: 'Entrepreneur', message: 'Calvin: You know sometimes when I\'m talking, my words can\'t keep up with my thoughts... I wonder why we think faster than we speak. Hobbes: Probably so we can think twice.' },
        { img: 'https://th.bing.com/th/id/OIP.5FPfXodfJd4SsfodY1oqggHaE7?w=292&h=187&c=7&r=0&o=5&dpr=1.5&pid=1.7', name: 'Mr. Vinod Thapa', title: 'Entrepreneur', message: 'Calvin: You know sometimes when I\'m talking, my words can\'t keep up with my thoughts... I wonder why we think faster than we speak. Hobbes: Probably so we can think twice.' },
        { img: 'https://th.bing.com/th/id/OIP.t5Gw9pqS6NC4Ke2K79pmBAHaEK?w=333&h=187&c=7&r=0&o=5&dpr=1.5&pid=1.7', name: 'Mrs. Lisha', title: 'Entrepreneur', message: 'Calvin: You know sometimes when I\'m talking, my words can\'t keep up with my thoughts... I wonder why we think faster than we speak. Hobbes: Probably so we can think twice.' },
        { img: 'https://th.bing.com/th/id/OIP.Tv3oG-Is7dcMNcysxIVwLAHaHa?w=193&h=194&c=7&r=0&o=5&dpr=1.5&pid=1.7', name: 'Mr. Jack', title: 'Entrepreneur', message: 'Calvin: You know sometimes when I\'m talking, my words can\'t keep up with my thoughts... I wonder why we think faster than we speak. Hobbes: Probably so we can think twice.' },
        // Add more clients...
    ];

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setHrAnimated(true);
                }
            },
            { threshold: 0.3 } // Trigger when 30% of the section is visible
        );
        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }
        return () => {
            if (sectionRef.current) {
                observer.unobserve(sectionRef.current);
            }
        };
    }, []);

    return (
        <div>
            <section ref={sectionRef} className="section section-testimonial">
                <div className="container mx-auto px-[5vw]">
                    <h2 className="text-3xl font-bold text-center leading-3">Happy Client Works</h2>
                    <hr className={`h-[0.3vw] w-full bg-[#FFAB00] my-[2vw] transition-all duration-[2s] ease-in-out ${hrAnimated ? 'scale-x-100' : 'scale-x-0'}`} />
                    <Swiper
                        pagination={{ clickable: true }}
                        modules={[Pagination, Autoplay]}
                        autoplay={{ delay: 3000, disableOnInteraction: false }}
                        loop={true}
                        spaceBetween={30}
                        slidesPerView={1}
                        breakpoints={{
                            640: { slidesPerView: 1 },
                            768: { slidesPerView: 2 },
                            1024: { slidesPerView: 3 },
                        }}
                        className="mySwiper"
                    >
                        {clients.map((client, index) => (
                            <SwiperSlide key={index}>
                                <div className="swiper-client-msg bg-gray-100 rounded-lg shadow-lg p-6">
                                    <p className="relative text-left text-lg mb-6">{client.message}</p>
                                </div>
                                <div className="swiper-client-data flex items-center justify-center mt-[5vw] mb-[12vw] sm:mt-[3vw] sm:mb-[6vw] md:mt-[2vw] md:mb-[6vw] lg:mt-[2vw] lg:mb-[4vw]">
                                    <figure className="mr-4">
                                        <img
                                            loading="lazy"
                                            src={client.img}
                                            alt={client.name}
                                            className="rounded-full border-4 border-blue-200 w-[15vw] h-[15vw] sm:w-[10vw] sm:h-[10vw] md:w-[8vw] md:h-[8vw] lg:w-[5vw] lg:h-[5vw]"
                                        />
                                    </figure>
                                    <div className="client-data-details">
                                        <p className="font-bold text-lg">{client.name}</p>
                                        <p className="text-sm text-gray-500">{client.title}</p>
                                    </div>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
            </section>
        </div>
    );
}

export default OurTeam;
