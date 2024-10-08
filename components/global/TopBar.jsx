"use client";
import {
  FaMapMarkerAlt,
  FaClock,
  FaPhoneAlt,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";

const Topbar = () => (
  <div className="w-full bg-[#1e5369] gap-2 md:px-4  text-white flex py-2 ">
       <div className=' w-1/2   flex flex-col md:flex-row '>
 
      <div className='flex  items-center'>
  <div className='w-5   '>
  <FaMapMarkerAlt className="text-blue-500 " />
 
  </div>
  <div className=''>
  <span className="text-sm text-nowrap"> Sector 13,Chandigarh</span>
  </div>

  </div>
    <div className='pl-5 md:pl-1  flex items-center '> 
      <span className='text-sm hidden sm:block'>Panchkula ,</span><span className="text-sm">Chandigarh 160101
          </span></div>

   </div>


<div className='flex flex-col  md:flex-row   justify-end w-1/2 '>
  <div className='flex  items-center'>
  <div className='w-5 '>
  <FaPhoneAlt className="text-blue-500 " />
 
  </div>
  <div className=''>
  <span className='text-sm'>+91 977972776 , </span>
  </div>
  </div>

 
  <div className='pl-5  md:pl-1'>
  <span className="text-sm ">Kreativantech@gmail.com</span>
  </div>

</div>


  </div>
);

export default Topbar;
