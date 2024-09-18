"use client"
import React from 'react';
import HeroSec from '@/components/aboutUs/HeroSec';
import OurTeam from '@/components/aboutUs/OurTeam';
import WhatWeOffer from '@/components/aboutUs/WhatWeOffer';
import WhyChooseUS from '@/components/aboutUs/WhyChooseUs';
import QnA from '@/components/aboutUs/QnA';
import ParallaxSection from '@/components/home/ParallaxSection';
import OurJourney from '@/components/aboutUs/OurJourney';

const Page = () => {

  return (
    <div className="bg-white flex flex-col gap-[5vw] text-black">

      {/* Section-1 --> hero section */}
      <div className="w-full h-full">
        <HeroSec />
      </div>


      {/* Section-2 -->  Our Team */}
      <div className="divider">
        <OurTeam />
      </div>

      {/* Section-3 --> What we offer */}
      <div className="divider">
        <WhatWeOffer />
      </div>

      {/* Section-5 --> Why Choose US */}
      <div className="divider">
        <WhyChooseUS/>
      </div>

      {/* Section-7 --> ParallelxSection*/}
      <div className="w-full mb-[2vw] px-10 py-6 ">
        <ParallaxSection/>
      </div>

      {/* Section-6 --> Freq ask que*/}
      <div class="divider">
        <QnA/>
      </div>

      {/* <div className="w-full h-screen">
        <OurJourney/>
      </div> */}

    </div>
  )
}
export default Page