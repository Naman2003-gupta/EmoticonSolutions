import { FaInstagram, } from 'react-icons/fa';
import { FaLinkedin } from "react-icons/fa6";
import { FaSquareUpwork } from "react-icons/fa6";
import logo from '../../public/home/emoticon-logo.png';
import Image from 'next/image';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-[#cce4f8] via-[#8cd4e6] to-[#14a9ce]  px-4">
      <div className="max-w-screen-xl px-4 py-16 mx-auto sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="flex flex-col items-center justify-center lg:items-center">
            <div className=" w-full flex items-center justify-center ">
              <Image
                src={logo}
                layout="cover"
                width={200}
                height={150}
                className="object-contain cursor-pointer"
                alt="logo"
              />
            </div>

            {/* our partners section */}
            {/* <h2 className='text-[#323131] font-medium text-[3vh] md:text-[2vw] lg:text-[1.8vw]'>Our Partners</h2>

            <div className="flex pt-[1vw] md:pt-0 lg:pt-[0.5vw] space-x-2 text-gray-600 justify-center lg:justify-center">
              <a href="https://www.goodfirms.co/" target="_blank" rel="noopener noreferrer">
                <div className="w-[40px] h-[45px] flex items-center justify-center overflow-hidden">
                  <img
                    src="/images/goodfirm.png"
                    className="w-full h-full object-cover"
                    alt="Goodfirms logo"
                  />
                </div>
              </a>
              <a href="https://designrush.com" target="_blank" rel="noopener noreferrer">
                <div className="w-[40px] h-[45px] flex items-center justify-center overflow-hidden">
                  <img
                    src="/images/DesignRush.png"
                    className=" h-full object-cover"
                    alt="DesignRush logo"
                  />
                </div>
              </a>
              <a href="https://clutch.co/" target="_blank" rel="noopener noreferrer">
                <div className="w-[40px] h-[45px] flex items-center justify-center overflow-hidden">
                  <img
                    src="/images/clutchlogo.png"
                    className=" h-full object-cover"
                    alt="Clutch logo"
                  />
                </div>
              </a>
              <a href="https://reputedfirms.com/" target="_blank" rel="noopener noreferrer">
                <div className="w-[40px] h-[40px] flex items-center justify-center overflow-hidden">
                  <img
                    src="/images/reputedfirm.png"
                    className="h-[80%] object-cover"
                    alt="ReputedFirms logo"
                  />
                </div>
              </a>
            </div> */}
{/* 
            <div>
              <p className="pt-[1vw] md:pt-0 lg:pt-[0.1vw] text-[2vh] md:text-[2vw] lg:text-[1.3vw] text-gray-600 text-center">
                Mobile App Development Agency
              </p>
            </div> */}

            {/* grid */}
            <div className="flex pt-[1vw] md:pt-0 lg:pt-[0.5vw] space-x-6 text-gray-600 justify-center lg:justify-center">
              <a className="hover:opacity-75" href="https://www.upwork.com/agencies/1313646839979933696/" target="_blank" rel="noreferrer">
                <span className="sr-only"> Upwork </span>
                <FaSquareUpwork className="w-6 h-6" />
              </a>
              <a className="hover:opacity-75" href="https://www.instagram.com/solutionsemoticon/profilecard/?igsh=dXFiZ21tcnVmcHp6" target="_blank" rel="noreferrer">
                <span className="sr-only">Instagram</span>
                <FaInstagram className="w-6 h-6" />
              </a>
              <a className="hover:opacity-75" href="https://in.linkedin.com/in/emoticon-solutions-4573b71b9" target="_blank" rel="noreferrer">
                <span className="sr-only"> Linkedin </span>
                <FaLinkedin className="w-6 h-6" />
              </a>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-10 lg:col-span-2 sm:grid-cols-2 lg:grid-cols-4 mt-[1.5vw] text-center md:text-start">
            <div>
              <p className="font-medium text-[1.5vh] md:text-[1.3vw]">Company</p>
              <nav className="flex flex-col mt-4 space-y-2 text-[1.2vh] md:text-[1vw] text-gray-500">
                <a className="hover:opacity-75" href="/aboutUs">About</a>
                <a className="hover:opacity-75" href="/blogs">blog</a>
                <a className="hover:opacity-75" href="#">History</a>
                <a className="hover:opacity-75" href="/careers">Careers</a>
              </nav>
            </div>
            <div>
              <p className="font-medium text-[1.5vh] md:text-[1.3vw]">Services</p>
              <nav className="flex flex-col mt-4 space-y-2 text-[1.2vh] md:text-[1vw] text-gray-500">
                <a className="hover:opacity-75" href="/webDevelopment">Web Development</a>
                <a className="hover:opacity-75" href="/appDevelopment">App Development</a>
                <a className="hover:opacity-75" href="/uiux">Graphic Design</a>
                <a className="hover:opacity-75" href="/digitalMarketing">Digital Marketing</a>
              </nav>
            </div>
            <div>
              <p className="font-medium text-[1.5vh] md:text-[1.3vw]">Helpful Links</p>
              <nav className="flex flex-col mt-4 space-y-2 text-[1.2vh] md:text-[1vw] text-gray-500">
                <a className="hover:opacity-75" href="#">Contact</a>
                <a className="hover:opacity-75" href="/aboutUs">FAQs</a>
                <a className="hover:opacity-75" href="#">Live Chat</a>
              </nav>
            </div>
            <div>
              <p className="font-medium text-[1.5vh] md:text-[1.3vw]">Legal</p>
              <nav className="flex flex-col mt-4 space-y-2 text-[1.2vh] md:text-[1vw] text-gray-500">
                <a className="hover:opacity-75" href="/privacypolicy">Privacy Policy</a>
                <a className="hover:opacity-75" href="/termsandconditions">Terms & Conditions</a>
                <a className="hover:opacity-75" href="/returnspolicy">Returns Policy</a>
                <a className="hover:opacity-75" href="/accessibility">Accessibility</a>
              </nav>
            </div>
          </div>
        </div>
        <p className="mt-8 text-[2vh] md:text-[1.3vw] text-gray-800 text-center">
          © 2022-2024 Emoticon Solutions
        </p>
      </div>
    </footer>
  );
};

export default Footer;
