import { FaFacebookF, FaInstagram, FaTwitter, FaGithub, FaDribbble } from 'react-icons/fa';
import logo from '../../public/home/emoticon-logo.png';
import Image from 'next/image';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-[#b4d6f3] via-[#1993B3] to-[#1993B3]">
      <div className="max-w-screen-xl px-4 py-16 mx-auto sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="flex flex-col items-center lg:items-start">
            <div className=" w-full max-w-xs lg:max-w-sm  flex items-center justify-center  py-2">
              <Image 
                src={logo} 
                layout="cover" 
                width={500} // or the actual width of your image
                height={300} // or the actual height of your image
                className="object-contain" 
                alt="logo" 
              />
            </div>
            <p className="mt-4 text-sm text-gray-600 text-center lg:text-left">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas, accusantium.
            </p>
            <div className="flex mt-8 space-x-6 text-gray-600 justify-center lg:justify-start">
              <a className="hover:opacity-75" href="#" target="_blank" rel="noreferrer">
                <span className="sr-only"> Facebook </span>
                <FaFacebookF className="w-6 h-6" />
              </a>
              <a className="hover:opacity-75" href="#" target="_blank" rel="noreferrer">
                <span className="sr-only"> Instagram </span>
                <FaInstagram className="w-6 h-6" />
              </a>
              <a className="hover:opacity-75" href="#" target="_blank" rel="noreferrer">
                <span className="sr-only"> Twitter </span>
                <FaTwitter className="w-6 h-6" />
              </a>
              <a className="hover:opacity-75" href="#" target="_blank" rel="noreferrer">
                <span className="sr-only"> GitHub </span>
                <FaGithub className="w-6 h-6" />
              </a>
              <a className="hover:opacity-75" href="#" target="_blank" rel="noreferrer">
                <span className="sr-only"> Dribbble </span>
                <FaDribbble className="w-6 h-6" />
              </a>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-8 lg:col-span-2 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <p className="font-medium">Company</p>
              <nav className="flex flex-col mt-4 space-y-2 text-sm text-gray-500">
                <a className="hover:opacity-75" href="/aboutUs">About</a>
                <a className="hover:opacity-75" href="/blogs">blog</a>
                <a className="hover:opacity-75" href="#">History</a>
                <a className="hover:opacity-75" href="/careers">Careers</a>
              </nav>
            </div>
            <div>
              <p className="font-medium">Services</p>
              <nav className="flex flex-col mt-4 space-y-2 text-sm text-gray-500">
                <a className="hover:opacity-75" href="/webDevelopment">Web Development</a>
                <a className="hover:opacity-75" href="/appDevelopment">App Development</a>
                <a className="hover:opacity-75" href="/uiux">Graphic Design</a>
                <a className="hover:opacity-75" href="/digitalMarketing">Digital Marketing</a>
              </nav>
            </div>
            <div>
              <p className="font-medium">Helpful Links</p>
              <nav className="flex flex-col mt-4 space-y-2 text-sm text-gray-500">
                <a className="hover:opacity-75" href="#">Contact</a>
                <a className="hover:opacity-75" href="#">FAQs</a>
                <a className="hover:opacity-75" href="#">Live Chat</a>
              </nav>
            </div>
            <div>
              <p className="font-medium">Legal</p>
              <nav className="flex flex-col mt-4 space-y-2 text-sm text-gray-500">
                <a className="hover:opacity-75" href="/privacypolicy">Privacy Policy</a>
                <a className="hover:opacity-75" href="/termsandconditions">Terms & Conditions</a>
                <a className="hover:opacity-75" href="/returnspolicy">Returns Policy</a>
                <a className="hover:opacity-75" href="/accessibility">Accessibility</a>
              </nav>
            </div>
          </div>
        </div>
        <p className="mt-8 text-xs text-gray-800 text-center">
          © 2022 Company Name
        </p>
      </div>
    </footer>
  );
};

export default Footer;
