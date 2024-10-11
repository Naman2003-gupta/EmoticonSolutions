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
        {
          img: 'https://images.pexels.com/photos/28845478/pexels-photo-28845478/free-photo-of-smiling-woman-in-white-shirt-portrait.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1', // Female
          name: 'Ms. Emily Roberts',
          title: 'Marketing Expert',
          message: 'Their marketing solutions boosted our online presence. The team was efficient, and results exceeded all expectations.',
        },
        {
          img: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg', // Male
          name: 'Mr. David Spencer',
          title: 'Tech Entrepreneur',
          message: 'The agency delivered a web app on time that exceeded our expectations. Their development skills and attention to detail were exceptional.',
        },
        {
          img: 'https://images.pexels.com/photos/7580822/pexels-photo-7580822.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1', // Female
          name: 'Ms. Aisha Patel',
          title: 'E-commerce Specialist',
          message: 'Their services transformed our e-commerce platform. Their understanding of business needs and execution was top-notch.',
        },
        {
          img: 'https://images.pexels.com/photos/5921405/pexels-photo-5921405.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1', // Male
          name: 'Mr. Samuel Lee',
          title: 'Startup Founder',
          message: 'Their creative approach and dedication to our project were crucial to our startup’s success. We are extremely pleased with the final product.',
        },
        {
          img: 'https://images.pexels.com/photos/5686048/pexels-photo-5686048.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1', // Female
          name: 'Mrs. Olivia Thompson',
          title: 'Fashion Retailer',
          message: 'Their strategies significantly increased our store’s online traffic and sales. We were impressed with their work and dedication to our business.',
        },
        {
          img: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg', // Male
          name: 'Mr. Michael Carter',
          title: 'Software Engineer',
          message: 'The UI/UX design they provided gave our app a competitive edge. Their knowledge and creativity made a huge impact on our success.',
        },
        {
          img: 'https://images.pexels.com/photos/28845661/pexels-photo-28845661/free-photo-of-smiling-woman-in-summer-dress-with-lush-greenery.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1', // Female
          name: 'Ms. Sophia Green',
          title: 'Content Creator',
          message: 'Their branding strategy transformed my online presence, giving it consistency and professionalism.',
        },
        {
          img: 'https://images.pexels.com/photos/839011/pexels-photo-839011.jpeg', // Male
          name: 'Mr. John Williams',
          title: 'Real Estate Investor',
          message: 'Their web design and SEO expertise helped us generate more leads and improve visibility. They delivered exactly what we needed for growth.',
        }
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
                    <hr className={` h-[1vw] md:h-[0.3vw] w-full bg-[#FFAB00] my-[8vw] md:my-[2vw] transition-all duration-[2s] ease-in-out ${hrAnimated ? 'scale-x-100' : 'scale-x-0'}`} />
                    <Swiper
                        pagination={{ clickable: true }}
                        modules={[Pagination, Autoplay]}
                        autoplay={{ delay: 3000, disableOnInteraction: false }}
                        loop={true}
                        spaceBetween={30}
                        slidesPerView={1}
                        style={{
                            paddingTop: "2vw",
                            paddingBottom: "2vw",
                          }}
                        breakpoints={{
                            640: { slidesPerView: 1 },
                            768: { slidesPerView: 2 },
                            1024: { slidesPerView: 3 },
                        }}
                        className="mySwiper"
                    >
                        {clients.map((client, index) => (
                            <SwiperSlide key={index}>
                                <div className="swiper-client-msg bg-gray-100 rounded-lg shadow-lg p-6 cursor-pointer hover:scale-110 hover:duration-300 ">
                                    <p className="relative text-left text-lg mb-6">{client.message}</p>
                                </div>
                                <div className="swiper-client-data flex items-center justify-center mt-[5vw] mb-[12vw] sm:mt-[3vw] sm:mb-[6vw] md:mt-[2vw] md:mb-[6vw] lg:mt-[2vw] lg:mb-[4vw]">
                                    <figure className="mr-4">
                                        <img
                                            loading="lazy"
                                            src={client.img}
                                            alt={client.name}
                                            className="rounded-full border-4 object-cover border-blue-200 w-[15vw] h-[15vw] sm:w-[10vw] sm:h-[10vw] md:w-[8vw] md:h-[8vw] lg:w-[5vw] lg:h-[5vw]"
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
