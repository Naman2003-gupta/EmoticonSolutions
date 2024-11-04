"use client"
import React,{ useEffect,useState } from "react";
import ServiceHeero from "@/components/ServiceHeero";
import DProcess from "@/components/dprocess";
import DProcessmv from "@/components/Dprocessmv";

import { FaBullhorn, FaSearch, FaPenNib, FaEnvelope, FaChartLine, FaUsers, FaLifeRing } from 'react-icons/fa';
import Project from "@/components/Project";
import Whatweprovide from "@/components/Whatweprovide";
import Whatweprovide2 from "@/components/Whatweprovide2";
import Seosem from "@/components/Seosem";
import Techweuse from "@/components/Techweuse";
import WhatWeOffer from "@/components/WhatWeOffer";
// import Scrousel from "@/components/Scrousel";
import CardsEvent from "@/components/CardsEvent";
import UIUXBanner from "@/components/Uiuxbanner";


const App = () => {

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
  const logos = [
    { src: "https://img.freepik.com/free-vector/symetrical-business-logo_1025-939.jpg?uid=R162705907&ga=GA1.1.905242864.1725963012&semt=ais_hybrid", alt: "Visutate" },
    { src: "https://img.freepik.com/free-vector/symetrical-business-logo_1025-939.jpg?uid=R162705907&ga=GA1.1.905242864.1725963012&semt=ais_hybrid", alt: "Zome" },
    { src: "https://img.freepik.com/free-vector/symetrical-business-logo_1025-939.jpg?uid=R162705907&ga=GA1.1.905242864.1725963012&semt=ais_hybrid", alt: "Aeon XR" },
    { src: "https://img.freepik.com/free-vector/symetrical-business-logo_1025-939.jpg?uid=R162705907&ga=GA1.1.905242864.1725963012&semt=ais_hybrid", alt: "AR Anatomy" },
  ];

  const stats = [
    // { value: "11+", label: "Years of Experience" },
    // { value: "25+", label: "Countries Served" },
    // { value: "250+", label: "Tech Enthusiasts" },
    // { value: "1000+", label: "Products Delivered" },
  ];

      const count1 = useCountUp(250, 11, 2000);
      const count2 = useCountUp(250, 25, 2000);
      const count3 = useCountUp(0, 250, 2000);
      const count4 = useCountUp(250, 300, 2000);

      stats.push({value:count1,label:"Years of Experience"})
      stats.push({value:count2,label:"Countries Served"})
      stats.push({value:count3,label:"Tech Enthusiasts"})
      stats.push({value:count4,label:"Products Delivered"}) 



  const steps = [
    {
      stepNumber: 1,
      icon: <FaBullhorn size={24} />,
      title: 'Consulting Services',
      description: 'Our team provides expert consulting services, guiding you through every step of the design process. Whether its mobile app UI design or web design we assist you with the best expertise.',
    },
    {
      stepNumber: 2,
      icon: <FaSearch size={24} />,
      title: 'Prototyping',
      description: 'We create prototypes to ensure usability, where we meticulously optimize page layouts, strategically arranging elements for an intuitive and responsive digital experience.',
    },
    {
      stepNumber: 3,
      icon: <FaPenNib size={24} />,
      title: 'Web Design',
      description: 'With our responsive web design services, we transform your online presence, ensuring that your web UI UX design is visually stunning, highly functional, and user-friendly.',
    },
    {
      stepNumber: 4,
      icon: <FaEnvelope size={24} />,
      title: 'Mobile App Design',
      description: 'Our expertise extends to mobile UI UX design for both iOS and Android platforms, ensuring that your applications deliver exceptional usability to retain users.',
    },
    {
      stepNumber: 5,
      icon: <FaChartLine size={24} />,
      title: 'Wireframing',
      description: 'Wireframing is a crucial element of UI UX design and development services, mapping out the structure and content of your applications, and providing a clear blueprint for development.',
    },
    {
      stepNumber: 6,
      icon: <FaUsers size={24} />,
      title: 'UI Design Services',
      description: 'Apptunix specializes in UI design, making sure that the user interfaces of your applications are designed for an efficient and enjoyable user experience.',
    },
    {
      stepNumber: 7,
      icon: <FaLifeRing size={24} />,
      title: 'Ongoing Support and Optimization',
      description: 'We continuously monitor and optimize your marketing strategies to adapt to market trends and maintain a strong online presence for your business.',
    },
  ];

  const gifUrl = "https://media.giphy.com/media/3o7aD5tv1ogNBtDhDi/giphy.gif";
  const cardData = [
    {
      image: "/images/p3.png",
      text: "We continuously monitor and optimize your marketing strategies to adapt to market trends and maintain a strong online presence for your business."
    },
    {
      image: "/images/p2.png",
      text: "We continuously monitor and optimize your marketing strategies to adapt to market trends and maintain a strong online presence for your business."
    },
    {
      image: "/images/p1.png",
      text: "We continuously monitor and optimize your marketing strategies to adapt to market trends and maintain a strong online presence for your business."
    },
  ];


  return (
    <div>
      <ServiceHeero

        title="UI/UX Design &
Development Services"
        description="As a leading UI UX design service company, we specialize in
crafting visually engaging and user-friendly interfaces that
leave a lasting impression."
        buttonText="Schedule a Free Consultation"
        gifUrl="https://media3.giphy.com/media/v1.Y2lkPTc5MGI3NjExYjZiZ2htbml5aGwxdXkzOG9jZWR0dTRyZXE0cmVyZ2QydWYwbWZ0OSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/4tnhW4SZOPqmIf9Avt/giphy.webp"
        logos={logos}
        stats={stats}
      />

      <div className="hidden md:block">
        <DProcess steps={steps}
        title2="UI/UX Design Process" />
      </div>
      <div className="block lg:hidden">
        <h1 className="px-7 text-xl font-bold">Elevate User Experience with Emoticon</h1>
        <DProcessmv
        />
      </div>
     
      <div>
        <Techweuse />
      </div>
     
      
      {/* <div>
        <Scrousel />
      </div> */}
      <div>
        <CardsEvent />
      </div>
      

      <div>
        <Whatweprovide
          mtitle="web design"
          title="Crafting Experiences That Bring Results"
          buttonText="Boost Your Customer Experience"
          facts="You have just 10 seconds before an average consumer forms an opinion about your brand."
          description="As a leading AR VR app development company, we offer tailored AR/VR services that leverage cutting-edge technology to elevate your digital product value proposition."
          imageUrl="https://www.code-brew.com/wp-content/uploads/2019/10/Double-click-to-edit.png"
        />;
        </div>
        
      <div className="mt-20">
        <Whatweprovide2
          mtitle="SEO"
          title="Increasing Traffic Organically"
          buttonText="Start Ranking Higher On The Search Engines "
          facts="The top 5 results in Google get almost 70% of all clicks"
          description="We help you drive high quality traffic from relevant back-links, which is though time-consuming process yet promises great results."
          imageUrl="https://www.code-brew.com/wp-content/uploads/2019/10/2447845@2x.jpg"
        />;
        </div>
      <div className="mt-20">
        <Whatweprovide
          mtitle="SEM"
          title="Reach Your Audience Faster Than Ever"
          buttonText="Drive More Qualified Leads & Conversions"
          facts="Targeting wrong audience is held responsible for failure of 54% businesses"
          description="Connect with the right audience at the right time through different marketing services on the right platform."
          imageUrl="https://www.code-brew.com/wp-content/uploads/2019/10/Double-click-to-edit.png"
        />;
        </div>
      {/* < Seosem /> */}
      <div>
        <UIUXBanner 
         buttonText="Reach Out Now!"/>
      </div>
      <div className="mt-20">
        <Whatweprovide2
          mtitle="SMM"
          title="Grow Your Brand With Social Media"
          buttonText="Amplify Your Business Socially "
          facts="71% of consumers who have had a good social media service experience with a brand recommend it to others"
          description="Make your brand heard & shared with social media strategy/campaign crafted after in-depth study of your business goals."
          imageUrl="https://www.code-brew.com/wp-content/uploads/2019/11/341547-pa-98-ea-576-copy@2x.jpg"
        />
        </div>
      <div className="mt-20">
        <Whatweprovide
          mtitle="Content Marketin"
          title="Educate, Engage & Convert"
          buttonText="Increase Your Brand Awareness & Loyalty"
          facts="47% of buyers consume nearly 5 pieces of content before talking to a sales rep"
          description="Keep your customers informed & engaged with content (blogs, vidoes, infographics, whitepapers, creatives, etc.), which is relevant to them & your business."
          imageUrl="https://www.code-brew.com/wp-content/uploads/2019/10/layer-0-copy@2x.png"
        />;
        </div>
        <div className="flex justify-center  items-center py-10 ">
    <Project
      cardData={cardData}
    />
  </div>
        <div>
        <WhatWeOffer />
      </div>
     
    </div>


  );
};

export default App;



