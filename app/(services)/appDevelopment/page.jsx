import React from 'react'
import ServiceHeero from "@/components/ServiceHeero";
import DProcess from "@/components/dprocess";
import { FaBullhorn, FaSearch, FaPenNib, FaEnvelope, FaChartLine, FaUsers, FaLifeRing } from 'react-icons/fa';
import Crousel from "@/components/Crousel";

const page = () => {
  const steps = [
    {
      stepNumber: 1,
      icon: <FaBullhorn size={24} />,
      title: 'Social Media Management',
      description: 'We manage your brand\'s social media presence by creating engaging content, scheduling posts, and monitoring analytics to increase audience engagement.',
    },
    {
      stepNumber: 2,
      icon: <FaSearch size={24} />,
      title: 'Search Engine Optimization (SEO)',
      description: 'We enhance your online visibility through on-page and off-page SEO strategies, improving your site\'s ranking on search engines and driving organic traffic.',
    },
    {
      stepNumber: 3,
      icon: <FaPenNib size={24} />,
      title: 'Content Creation',
      description: 'Our team crafts compelling content, including blog posts, videos, and infographics that resonate with your audience and build your brand authority.',
    },
    {
      stepNumber: 4,
      icon: <FaEnvelope size={24} />,
      title: 'Email Marketing',
      description: 'We develop personalized email marketing campaigns that nurture leads, promote your services, and maintain communication with your customers.',
    },
    {
      stepNumber: 5,
      icon: <FaChartLine size={24} />,
      title: 'Data Analytics & Reporting',
      description: 'Our data-driven approach helps track performance metrics, providing insights into what works best and fine-tuning your digital marketing strategy accordingly.',
    },
    {
      stepNumber: 6,
      icon: <FaUsers size={24} />,
      title: 'Targeted Advertising',
      description: 'We create paid advertising campaigns that target specific demographics and audiences, ensuring maximum ROI for your marketing spend.',
    },
    {
      stepNumber: 7,
      icon: <FaLifeRing size={24} />,
      title: 'Ongoing Support and Optimization',
      description: 'We continuously monitor and optimize your marketing strategies to adapt to market trends and maintain a strong online presence for your business.',
    },
  ];
  const logos = [
    { src: "https://img.freepik.com/free-vector/symetrical-business-logo_1025-939.jpg?uid=R162705907&ga=GA1.1.905242864.1725963012&semt=ais_hybrid", alt: "Visutate" },
    { src: "https://img.freepik.com/free-vector/symetrical-business-logo_1025-939.jpg?uid=R162705907&ga=GA1.1.905242864.1725963012&semt=ais_hybrid", alt: "Zome" },
    { src: "https://img.freepik.com/free-vector/symetrical-business-logo_1025-939.jpg?uid=R162705907&ga=GA1.1.905242864.1725963012&semt=ais_hybrid", alt: "Aeon XR" },
    { src: "https://img.freepik.com/free-vector/symetrical-business-logo_1025-939.jpg?uid=R162705907&ga=GA1.1.905242864.1725963012&semt=ais_hybrid", alt: "AR Anatomy" },
  ];

  const stats = [
    { value: "11+", label: "Years of Experience" },
    { value: "25+", label: "Countries Served" },
    { value: "250+", label: "Tech Enthusiasts" },
    { value: "1000+", label: "Products Delivered" },
  ];
  const gifUrl = "https://media.giphy.com/media/3o7aD5tv1ogNBtDhDi/giphy.gif";
  return (
    <div>
  <ServiceHeero
      title="App Development"
      description="As a leading AR VR app development company, we offer tailored AR/VR services that leverage cutting-edge technology to elevate your digital product value proposition."
      buttonText="Schedule a Free Consultation"
      gifUrl={gifUrl} 
      logos={logos}
      stats={stats}
      // backgroundImage="https://img.freepik.com/free-vector/ai-technology-brain-background-vector-digital-transformation-concept_53876-117817.jpg?uid=R162705907&ga=GA1.1.905242864.1725963012&semt=ais_hybrid"
    />
  <div>
      <DProcess steps={steps} />
    </div>
    <div>
    <Crousel/>
    </div>
    

</div>
  )
}

export default page