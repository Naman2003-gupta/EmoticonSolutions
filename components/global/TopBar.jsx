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
  <div className="py-2 px-4 hidden lg:flex w-full bg-[#1e5369] h-8 overflow-hidden">
    <div className="container mx-auto text-[#F7FAFC] flex justify-between">
      <div className="flex items-center">
        <div className="flex items-center mr-6">
          <FaMapMarkerAlt className="text-blue-500 mr-2" />
          <span className="text-sm">
            Sector 13, Chandigarh, Panchkula, Chandigarh 160101
          </span>
        </div>
        <div className="flex items-center">
          <FaClock className="text-blue-500 mr-2" />
          <span className="text-sm">Mon - Fri: 09.00 AM - 06.00 PM</span>
        </div>
      </div>

      <div className="flex items-center">
        <div className="flex items-center mr-6">
          <FaPhoneAlt className="text-blue-500 mr-2" />
          <span className="text-sm">+91 8264470355 , KreativanTechnology@email.com</span>
        </div>
        <ul className="flex gap-6">


          <li>
            <a
              href="https://www.upwork.com/agencies/1123835407733112832/"
              rel="noreferrer"
              target="_blank"
              className="transition hover:opacity-75"
            >
              <span className="sr-only">Upwork</span>
              <svg
                width="13"
                height="13"
                viewBox="0 0 13 13"
                fill="none"
                xmlnsXlink="http://www.w3.org/1999/xlink"
              >
                <mask
                  id="mask0_898_2789"
                  maskUnits="userSpaceOnUse"
                  x="0"
                  y="0"
                  width="13"
                  height="13"
                >
                  <rect width="13" height="13" fill="url(#pattern0_898_2789)" />
                </mask>
                <g mask="url(#mask0_898_2789)">
                  <rect x="-5" y="-5" width="27" height="26" fill="#D9D9D9" />
                </g>
                <defs>
                  <image id="image0_898_2789" width="512" height="512" xlinkHref="" />
                </defs>
              </svg>
            </a>
          </li>
        </ul>
      </div>
    </div>
  </div>
);

export default Topbar;
