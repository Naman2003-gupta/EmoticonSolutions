"use client"
import React from 'react';
import HeroSec from '@/components/aboutUs/HeroSec';
import OurTeam from '@/components/aboutUs/OurTeam';
import WhatWeOffer from '@/components/aboutUs/WhatWeOffer';
import WhyChooseUS from '@/components/aboutUs/WhyChooseUs';
import QnA from '@/components/aboutUs/QnA';
import ParallaxSection from '@/components/home/ParallaxSection';
import OurJourney from '@/components/aboutUs/OurJourney';



const sectionData = {
  title: 'Why Choose Us',
  description:
    'More the years, the better the solutions! We have been partnering with brands and offering our expertise for more than a decade.',
  imageSrc:
    'https://cdn-hjokj.nitrocdn.com/xKvPrJeRKcMfBVHKpjbxbYMvqmxtHXge/assets/images/optimized/rev-0a84b58/d3l9a8mvoa6cl8.cloudfront.net/wp-content/uploads/2023/06/30185457/hm_whychs-new.png',
  features: [
    { title: 'Quality', description: 'We aim to deliver high-quality products.' },
    { title: 'Reliability', description: 'We are always dependable and consistent.' },
    { title: 'Flexibility', description: 'We adapt to meet our clients\' needs.' },
    { title: 'Competence', description: 'Our team consists of highly skilled professionals.' }
  ],
};



const Page = () => {
  const handleButtonClick = () => {
    console.log('Button clicked!');
  };

  return (
    <div className="bg-white flex flex-col gap-[5vw] text-black">

      {/* { Section-1 --> hero section */}
      <div className="w-full h-full">
        <HeroSec />
      </div>


       {/* Section-2 -->  Our Team */}
      <div className="">
        <OurTeam />
      </div>

       {/* Section-3 --> What we offer  */}
      <div className="">
        <WhatWeOffer />
      </div>

       {/* Section-5 --> Why Choose US  */}
      <div className="">
        <WhyChooseUS sectionData={sectionData} />
      </div>

      {/* Section-7 --> ParallelxSection*/}
      <div className="w-full px-10">
        <ParallaxSection 
        heading="Welcome to Our Company"
        description="We deliver innovative solutions to transform your business with cutting-edge technology and creative strategies."
        buttonText="Learn More"
        buttonSize="py-2 px-6"
        buttonOnClick={handleButtonClick}
        backgroundImage="https://images.pexels.com/photos/5685821/pexels-photo-5685821.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
        />
      </div>

      {/* Section-6 --> Freq ask que*/}
      <div class="">
        <QnA/>
      </div>

      <div className="w-full h-full my-[5vw]">
        <OurJourney/>
      </div>

    </div>
  )
}
export default Page