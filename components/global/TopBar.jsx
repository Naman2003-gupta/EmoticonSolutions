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
  <div className="w-full bg-[#1e5369] gap-2   text-white  py-1   ">
<div className='sm:w-[90%]  flex mx-auto'>


<div className="w-1/2  justify-center">
<div className=' flex   gap-2 text-[0.7rem] sm:text-sm'>
<span className='mt-[2px]'>
<FaMapMarkerAlt className="text-blue-500 " />
</span>
<span className=" text-wrap "> Sector 13 , Plot no:14 Chandigarh IT Park</span>


</div>
</div>

<div className='w-1/2  flex justify-end text-[0.7rem] sm:text-sm'>
<div className='flex  gap-2 justify-end w-4/5 '>
<span><FaPhoneAlt className="text-blue-500  mt-[2px] " /></span>
<span className=''>+91 977972776 ,  Kreativantech@gmail.com</span>



</div>



</div>



</div>


  </div>
);

export default Topbar;
