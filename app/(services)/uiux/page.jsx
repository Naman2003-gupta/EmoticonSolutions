import React from 'react'
import ServiceHeero from "@/components/ServiceHeero";

const page = () => {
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
    <ServiceHeero
    title="Web Development"
    description="MY sbfjksbksbrkfjsbrkgfbrskgbskrbgiskbg gdrjbgkrbgjrkbgjkreb"
    buttonText="Schedule a Free Consultation"
    gifUrl={gifUrl} 
    logos={logos}
    stats={stats}
    // backgroundImage="https://img.freepik.com/free-vector/ai-technology-brain-background-vector-digital-transformation-concept_53876-117817.jpg?uid=R162705907&ga=GA1.1.905242864.1725963012&semt=ais_hybrid"
  />
  )
}

export default page