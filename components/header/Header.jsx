"use client"
import React, { useState } from 'react';
import logo from '../../public/home/emoticon-logo.png';
import Image from 'next/image';
import ExpansionTile from './ExpansionTile';
import { FaCode, FaMobileAlt, FaPaintBrush, FaSearch, FaPenFancy } from 'react-icons/fa';
import DropDown from './Dropdown';
import ContactFormModal from '../contactForm/ContactFormModal';
import { FaInstagram, FaLinkedin } from 'react-icons/fa';
import Link from 'next/link';

import Topbar from '../global/TopBar';
const Header = () => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  // const [isModalOpen, setIsModalOpen] = useState(false);

  const open = () => {
    setIsModalOpen(true);
  }



  const close = () => {
    setIsModalOpen(false);
  }

  const toggleDrawer = () => {
    setIsDrawerOpen(!isDrawerOpen);
  };

  const [isModalOpen,setIsModalOpen] = useState(false)
  const handleClick = ()=>{
    setIsModalOpen(true)
  } 

  return (
    <div className=''>
      <Topbar/>
      <ContactFormModal isModalOpen={isModalOpen} setIsModalOpen={setIsModalOpen}/>

      <div className="flex flex-wrap place-items-center w-full">
        <section className="relative mx-auto w-full">
          <nav className="flex justify-between bg-[#1993B3] bg-opacity-50 text-white w-full py-4 backdrop-blur-md backdrop-brightness-110">
            <div className="px-5 xl:px-12  flex w-full justify-between items-center">
              <div className="text-3xl font-bold font-heading" href="#">
                <div className="xl:h-16 lg:h-15 sm:h-10 h-10 ">
                  <Link href="/" className="xl:h-16 lg:h-15 sm:h-10 h-10">
                  <Image layout='cover' className="h-full w-full object-cover" src={logo} alt="logo" />
                  </Link>
                </div>
              </div>

              {/* Desktop Navigation */}
              <ul className="hidden md:flex items-center justify-between px-4 mx-auto font-semibold font-heading space-x-12">
                <li><a className="hover:text-gray-200  zoom-large from-center" href="/">Home</a></li>
                <li><a className="hover:text-gray-200 zoom-large from-center" href="/aboutUs">About Us</a></li>
                <li><a className="hover:text-gray-200 zoom-large text-blacktext z-50" href="/webDevelopment"><DropDown/></a></li>
                <li><a className="hover:text-gray-200 zoom-large from-center" href="/blogs">Blogs</a></li>
              </ul>

              <div className="hidden md:flex space-x-5 items-center">
                <button onClick={open} className='btn-one px-4 py-2'>Contact US</button>
              </div>

              {/* Hamburger Menu for Small Screens */}
              <div className="md:hidden flex items-center">
                <button onClick={toggleDrawer} className="text-white focus:outline-none">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                </button>
              </div>
            </div>
          </nav>
        </section>
      </div>

      {/* Drawer */}
      <div className={`fixed inset-y-0 left-0 z-30 w-[70%] bg-white transform ${isDrawerOpen ? 'translate-x-0' : '-translate-x-full'} transition-transform duration-300 ease-in-out md:hidden`}>
        <div className="flex items-center justify-between p-4 bg-[#1993B3] bg-opacity-50 text-white">
          <div className="text-xl font-bold">Menu</div>
          <button onClick={toggleDrawer} className="text-white focus:outline-none">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <ul className="flex flex-col p-4 gap-4 font-semibold">
          <li><a className="hover:text-gray-700" href="/">Home</a></li>
          <li><a className="hover:text-gray-700" href="/aboutUs">About Us</a></li>
          <li><a className="hover:text-gray-700" href="/webDevelopment">Web Development</a></li>
          <li><a className="hover:text-gray-700" href="/appDevelopment">App Development</a></li>
          <li><a className="hover:text-gray-700" href="/digitalMarketing">Digital Marketing</a></li>
          <li><a className="hover:text-gray-700" href="/uiux">Graphics Marketing</a></li>
          {/* <li>
            <ExpansionTile title="Services">
              <a href="/webDevelopment" className="flex items-center px-4 py-3 text-sm text-gray-600 capitalize transition-colors duration-200 transform hover:bg-gray-100">
                <FaCode className="mr-2" />
                Web Development
              </a>
              <a href="appDevelopment" className="flex items-center px-4 py-3 text-sm text-gray-600 capitalize transition-colors duration-200 transform hover:bg-gray-100">
                <FaMobileAlt className="mr-2" />
                App Development
              </a>
              <a href="uiux" className="flex items-center px-4 py-3 text-sm text-gray-600 capitalize transition-colors duration-200 transform hover:bg-gray-100">
                <FaPaintBrush className="mr-2" />
                Graphics
              </a>
              <a href="digitalMarketing" className="flex items-center px-4 py-3 text-sm text-gray-600 capitalize transition-colors duration-200 transform hover:bg-gray-100">
                <FaSearch className="mr-2" />
                Digital Marketing
              </a>
            </ExpansionTile>
          </li> */}
          <li><a className="hover:text-gray-700" href="/blogs">Blogs</a></li>
          <li><a className="hover:text-gray-700 " href="#" onClick={handleClick}>Contact Us</a></li>
        </ul>
      </div>

      {/* Overlay for drawer */}
      {isDrawerOpen && (
        <div onClick={toggleDrawer} className="fixed inset-0 bg-black opacity-50 z-20 md:hidden"></div>
      )}

      {/* Twitter Link */}
      <div className="fixed bottom-0 right-0   z-10 flex   ">
        <div className=' w-full'>
        <a
          title="Follow me on Instagram"
         href="https://www.instagram.com/solutionsemoticon/profilecard/?igsh=dXFiZ21tcnVmcHp6"
          target="_blank"
          rel="noopener noreferrer"
          className=" w-16 h-16 rounded-full flex items-center justify-center transition-all shadow hover:shadow-lg transform hover:scale-110 hover:rotate-12"
        >
          <FaInstagram className="text-5xl text-gray-800 ml-5 " /> 
        </a>
        </div>
     <div className=' w-full'>
     <a
          title="Follow me on LinkedIn"
          href="https://in.linkedin.com/in/emoticon-solutions-4573b71b9"
          target="_blank"
          rel="noopener noreferrer"
          className=" w-16 h-16 rounded-full flex items-center justify-center transition-all shadow hover:shadow-lg transform hover:scale-110 hover:rotate-12"
        >
          <FaLinkedin className="text-5xl text-gray-800 ml-5" /> 
        </a>
     </div>
      </div>



    </div>
  );
}

export default Header;
