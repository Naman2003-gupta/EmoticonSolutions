"use client"
import React from 'react'
import { useParams } from 'next/navigation';
import Image from '../../../components/Image';
import HeadingAndText from '@/components/blogs/HeadingAndText';
function BlogsPost() {
const BlogData = [
    {
      "id": 1,
      "heading": "Introduction to Next.js",
      "author": "Jane Doe",
      "date": "2024-09-15",
      "data": "Next.js is a popular framework for building React applications with features such as server-side rendering, static site generation, and more.",
      "path": "https://images.pexels.com/photos/270632/pexels-photo-270632.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
    },
    {
      "id": 2,
      "heading": "Understanding Dynamic Routing",
      "author": "John Smith",
      "date": "2024-09-16",
      "data": "Dynamic routing in Next.js allows you to create pages with dynamic content based on URL parameters. This is achieved using file names with square brackets.",
      "path": "https://img.freepik.com/free-vector/react-native-mobile-app-abstract-concept-illustration-cross-platform-native-mobile-app-development-framework-javascript-library-user-interface-operating-system_335657-3350.jpg?t=st=1726479113~exp=1726482713~hmac=d59879ccaaf5399d869be90233d1405601d8c821cb786042f5d7b96252900e4a&w=826"
    },
    {
      "id": 3,
      "heading": "Deploying Your Next.js App",
      "author": "Alice Johnson",
      "date": "2024-09-17",
      "data": "Deploying a Next.js application can be done on various platforms including Vercel, Netlify, and traditional servers. Each platform offers specific features and optimizations for Next.js apps.",
      "path": "https://img.freepik.com/free-vector/advanced-computer-skills-abstract-concept-illustration_335657-3877.jpg?t=st=1726479184~exp=1726482784~hmac=c1947d4cd05005770c7e29bc37f9a1a75a9cfb5f2c6f2a10eb7863c4ab48e67c&w=826"
    },
    {
      "id": 4,
      "heading": "Advanced State Management in React",
      "author": "Emily Davis",
      "date": "2024-09-18",
      "data": "State management is a crucial part of building scalable React applications. This article explores advanced techniques for managing state in React, including context API, Redux, and Zustand.",
      "path": "https://img.freepik.com/free-vector/hand-drawn-flat-design-sql-illustration_23-2149245997.jpg?t=st=1726479250~exp=1726482850~hmac=df40ac554d1faa269a582558ac1a44d68a204e6ce522a2cd4c0c770b54fb834c&w=826"
    }
  ]


    const {id}  = useParams();
    console.log("id............",id)
       
    const BlogPost = BlogData.find(val => val.id === parseInt(id));

    if(!BlogPost){
        return (<>No Blog Availiable</>)
    }
   
  return (
    <>
    <div className='w-[90%] mx-auto mt-8'>
    <div className=''>
    <div className=''>
    <HeadingAndText heading1={BlogPost.heading} Size={'font-extrabold text-3xl'}/>
    <HeadingAndText heading1={BlogPost.author} Size={'font-extrabold text-3xl '}/>
    <HeadingAndText desc={BlogPost.date} Size={'text-lg font-semibold'}/>
    </div>

    
    </div>
    <div className=' '>
      <Image path={BlogPost.path}></Image>
    </div>

    <div className=' mt-10 p-4'>
    <HeadingAndText desc={BlogPost.data} Size={'text-lg '}/>
      
    </div>

 
    
    </div>

    <div className='  p-8'>
    <HeadingAndText heading1={'SubHeading'} Size={'font-extrabold text-3xl'}/>
    <div className=' '>
      <Image path={BlogPost.path}></Image>
    </div>
    <HeadingAndText desc={'      Lorem ipsum dolor, sit amet consectetur adipisicing elit. Harum, voluptatibus dolorum quod minus fuga illo optio. Labore maiores molestiae quas cumque. Ut incidunt sit saepe at fugit, atque alias modi dicta quae, odit ea assumenda, obcaecati maxime cumque blanditiis. Reiciendis molestias labore animi voluptatem distinctio amet consectetur corporis, molestiae obcaecati, maxime quis veniam atque quas praesentium recusandae perferendis modi sit. Voluptates odio veritatis ea, consectetur mollitia voluptatibus, debitis, consequuntur maiores porro quidem officiis expedita adipisci minus eveniet soluta architecto doloremque sint corporis laborum. Deserunt quos, culpa temporibus, nostrum ipsam rem quod repellendus mollitia sequi ad, nobis dolorem vero vitae provident.'} Size={'text-lg '}/>

    </div>
    <div className='  p-4'>
    <HeadingAndText heading1={'SubHeading'} Size={'font-extrabold text-3xl'}/>
    <div className=' '>
      <Image path={BlogPost.path}></Image>
    </div>
    <HeadingAndText desc={'      Lorem ipsum dolor, sit amet consectetur adipisicing elit. Harum, voluptatibus dolorum quod minus fuga illo optio. Labore maiores molestiae quas cumque. Ut incidunt sit saepe at fugit, atque alias modi dicta quae, odit ea assumenda, obcaecati maxime cumque blanditiis. Reiciendis molestias labore animi voluptatem distinctio amet consectetur corporis, molestiae obcaecati, maxime quis veniam atque quas praesentium recusandae perferendis modi sit. Voluptates odio veritatis ea, consectetur mollitia voluptatibus, debitis, consequuntur maiores porro quidem officiis expedita adipisci minus eveniet soluta architecto doloremque sint corporis laborum. Deserunt quos, culpa temporibus, nostrum ipsam rem quod repellendus mollitia sequi ad, nobis dolorem vero vitae provident.'} Size={'text-lg '}/>

    </div>
    </>
  )
}

export default BlogsPost