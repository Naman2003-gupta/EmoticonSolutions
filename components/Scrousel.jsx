"use client"

import AliceCarousel from 'react-alice-carousel';
import 'react-alice-carousel/lib/alice-carousel.css';
import { FaArrowCircleRight } from "react-icons/fa";
import Button from '@/components/buttons/button';
const itemsData = [
  { id: 1, img1: "https://img.freepik.com/free-photo/middle-age-friends-night-having-dinner_23-2149190919.jpg?t=st=1726478239~exp=1726481839~hmac=1f124ca5cf94332375deb5fd274958abd846dca672f5265136ce0d77fb78a230&w=996", title: 'Synapse',content:"is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.", arrow:<FaArrowCircleRight />,explore:"Explore More" },
  { id: 2, img1: 'https://img.freepik.com/free-photo/middle-age-friends-night-having-dinner_23-2149190919.jpg?t=st=1726478239~exp=1726481839~hmac=1f124ca5cf94332375deb5fd274958abd846dca672f5265136ce0d77fb78a230&w=996', title: 'HyperTribe',content:"is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.",arrow:<FaArrowCircleRight /> ,explore:"Explore More"},
  { id: 3, img1: "https://img.freepik.com/free-photo/middle-age-friends-night-having-dinner_23-2149190919.jpg?t=st=1726478239~exp=1726481839~hmac=1f124ca5cf94332375deb5fd274958abd846dca672f5265136ce0d77fb78a230&w=996", title: 'Flipbase',content:"is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.",arrow:<FaArrowCircleRight />,explore:"Explore More" },
  { id: 4, img1: "https://img.freepik.com/free-photo/middle-age-friends-night-having-dinner_23-2149190919.jpg?t=st=1726478239~exp=1726481839~hmac=1f124ca5cf94332375deb5fd274958abd846dca672f5265136ce0d77fb78a230&w=996", title: 'Innovate',content:"is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.",arrow:<FaArrowCircleRight />,explore:"Explore More"  },
  { id: 5, img1: "https://img.freepik.com/free-photo/middle-age-friends-night-having-dinner_23-2149190919.jpg?t=st=1726478239~exp=1726481839~hmac=1f124ca5cf94332375deb5fd274958abd846dca672f5265136ce0d77fb78a230&w=996", title: 'Connect',content:"is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.",arrow:<FaArrowCircleRight />,explore:"Explore More"  },
  { id: 6, img1: "https://img.freepik.com/free-photo/middle-age-friends-night-having-dinner_23-2149190919.jpg?t=st=1726478239~exp=1726481839~hmac=1f124ca5cf94332375deb5fd274958abd846dca672f5265136ce0d77fb78a230&w=996", title: 'Fusion',content:"is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.",arrow:<FaArrowCircleRight />,explore:"Explore More"  },
  { id: 7, img1: "https://img.freepik.com/free-photo/middle-age-friends-night-having-dinner_23-2149190919.jpg?t=st=1726478239~exp=1726481839~hmac=1f124ca5cf94332375deb5fd274958abd846dca672f5265136ce0d77fb78a230&w=996", title: 'Synergy',content:"is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book." ,arrow:<FaArrowCircleRight />,explore:"Explore More" },
  { id: 8, img1: "https://img.freepik.com/free-photo/middle-age-friends-night-having-dinner_23-2149190919.jpg?t=st=1726478239~exp=1726481839~hmac=1f124ca5cf94332375deb5fd274958abd846dca672f5265136ce0d77fb78a230&w=996", title: 'Pulse',content:"is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book." ,arrow:<FaArrowCircleRight />,explore:"Explore More" },
  { id: 9, img1: "https://img.freepik.com/free-photo/middle-age-friends-night-having-dinner_23-2149190919.jpg?t=st=1726478239~exp=1726481839~hmac=1f124ca5cf94332375deb5fd274958abd846dca672f5265136ce0d77fb78a230&w=996", title: 'Echo',content:"is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.",arrow:<FaArrowCircleRight />,explore:"Explore More"  },
  { id: 10, img1: "https://img.freepik.com/free-photo/middle-age-friends-night-having-dinner_23-2149190919.jpg?t=st=1726478239~exp=1726481839~hmac=1f124ca5cf94332375deb5fd274958abd846dca672f5265136ce0d77fb78a230&w=996", title: 'Vortex',content:"is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book." ,arrow:<FaArrowCircleRight />,explore:"Explore More" },
  { id: 11, img1: "https://img.freepik.com/free-photo/middle-age-friends-night-having-dinner_23-2149190919.jpg?t=st=1726478239~exp=1726481839~hmac=1f124ca5cf94332375deb5fd274958abd846dca672f5265136ce0d77fb78a230&w=996", title: 'Nexus',content:"is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.",arrow:<FaArrowCircleRight />,explore:"Explore More"  }
];

const responsive = {
  0: { items: 1 },
  568: { items: 2 },
  1024: { items: 3 },
};

const Carousel2 = () => {
  const items = itemsData.map((item) => (
    <div key={item.id} className="item  rounded-3xl shadow-2xl shadow-slate-300  m-2 ">
      <div className="">
        <img src={item.img1} className="rounded-t-2xl" alt="" />
   
      </div>
      <div className="p-4">
        <p className="font-bold">{item.title}</p>
        <p className='mt-3'>{item.content}</p>
      </div>
            <div className='p-4 '>
            {/* <Button/> */}
            <button className='flex items-center gap-2 justify-center p-2 rounded-lg border-2 border-gray-400 text-xl'>{item.explore} {item.arrow}</button>
            </div>
      </div>
    
  
  ));

  return (
    <AliceCarousel
     disableDotsControls
      items={items}
      autoPlay
      infinite
      autoPlayInterval={2000}
      responsive={responsive}
      controlsStrategy="alternate"
    />
  );
};

export default Carousel2;
