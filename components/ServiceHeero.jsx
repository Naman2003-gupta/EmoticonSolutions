"use client"

import React from "react";

const ServiceHeero = () => {
  return (
    <div className=" text-white min-h-screen">

      <div className="relative bg-cover bg-no-repeat bg-center" style={{ backgroundImage: "url('https://img.freepik.com/free-vector/ai-technology-brain-background-vector-digital-transformation-concept_53876-117817.jpg?uid=R162705907&ga=GA1.1.905242864.1725963012&semt=ais_hybrid')" }}>
        <div className="container mx-auto text-left pl-24 py-28">

          <h1 className="text-5xl font-bold">Digital Marketing</h1>
          <p className="text-lg mt-4 max-w-2xl ">
            As a leading AR VR app development company, we offer tailored AR/VR services that leverage cutting-edge technology to elevate your digital product value proposition.
          </p>

          <button className="mt-8 bg-[#1a73e8] hover:bg-[#1458a9] text-white font-semibold py-3 px-8 rounded-full transition duration-300">
            Schedule a Free Consultation!
          </button>
        </div>

        <div className="container  text-left pl-24 mt-2">
          <p className="text-lg font-semibold mb-4">We Are Trusted By</p>
          <div className="flex justify-between py-10">
            <div className="flex  space-x-10 mt-4">
              <img src="https://img.freepik.com/free-vector/symetrical-business-logo_1025-939.jpg?uid=R162705907&ga=GA1.1.905242864.1725963012&semt=ais_hybrid" alt="Visutate" className="h-10 " />
              <img src="https://img.freepik.com/free-vector/symetrical-business-logo_1025-939.jpg?uid=R162705907&ga=GA1.1.905242864.1725963012&semt=ais_hybrid" alt="Zome" className="h-10 " />
              <img src="https://img.freepik.com/free-vector/symetrical-business-logo_1025-939.jpg?uid=R162705907&ga=GA1.1.905242864.1725963012&semt=ais_hybrid" alt="Aeon XR" className="h-10" />
              <img src="https://img.freepik.com/free-vector/symetrical-business-logo_1025-939.jpg?uid=R162705907&ga=GA1.1.905242864.1725963012&semt=ais_hybrid" alt="AR Anatomy" className="h-10" />
            </div>
          

          <div>
            <div className="container mx-auto  text-center">
              <div className="grid grid-cols-4  max-w-2xl mx-auto">
                <div>
                  <h2 className="text-3xl font-bold">11+</h2>
                  <p>Years of Experience</p>
                </div>
                <div>
                  <h2 className="text-3xl font-bold">25+</h2>
                  <p>Countries Served</p>
                </div>
                <div>
                  <h2 className="text-3xl font-bold">250+</h2>
                  <p>Tech Enthusiasts</p>
                </div>
                <div>
                  <h2 className="text-3xl font-bold">1000+</h2>
                  <p>Products Delivered</p>
                </div>
              </div>
            </div>
          </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceHeero;





