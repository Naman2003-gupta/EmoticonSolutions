"use client"
// import { useParams ,useSearchParams} from 'next/navigation';

import { useParams } from 'next/navigation';

import dynamic from 'next/dynamic';
import next from 'next';

const Image = dynamic(() => import('../../../components/Image'));
const HeadingAndText = dynamic(() => import('@/components/blogs/HeadingAndText'));
const Advertisement = dynamic(() => import('@/components/blogs/Advertisement'));
import BlogData from '../../../public/BlogData/blogData.json'
function BlogsPost() {


  // const BlogData = [
  //   {
  //     "id": 1,
  //     "category": "Web Development",
  //     "title": "The Future of Web Development",
  //     "subheading": "Exploring Next.js for Enhanced Web Experiences",
  //     "author": "Jane Doe",
  //     "date": "2024-09-15",
  //     "content": "Next.js has emerged as one of the most popular frameworks for building React applications, offering a robust set of features that cater to modern web development needs. Designed to enhance the capabilities of React, Next.js provides a seamless development experience with its emphasis on performance, scalability, and user experience.\n\nOne of the standout features of Next.js is its support for **server-side rendering (SSR)**, which allows web pages to be generated on the server and sent to the client fully rendered. This results in faster initial load times and improved SEO, as search engines can easily crawl the fully rendered HTML. In addition to SSR, Next.js supports **static site generation (SSG)**, enabling developers to pre-render pages at build time. This approach is ideal for content-heavy sites where performance and loading speed are paramount.\n\nAnother noteworthy feature of Next.js is **incremental static regeneration (ISR)**, which allows developers to update static content without needing a full rebuild of the application. This flexibility enables efficient updates and ensures that users always see the latest content.\n\nNext.js also simplifies routing with its file-based routing system, allowing developers to create routes simply by adding files in the `pages` directory. This intuitive approach reduces the complexity of routing management and accelerates development.\n\nAdditionally, Next.js provides built-in support for **API routes**, allowing developers to create serverless functions that can handle requests directly within their applications.",
  //     "image": "https://images.pexels.com/photos/270632/pexels-photo-270632.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
  //   },
  //   {
  //     "id": 2,
  //     "category": "App Development",
  //     "title": "Innovations in App Development",
  //     "subheading": "Dynamic Routing Techniques in Next.js",
  //     "author": "John Smith",
  //     "date": "2024-09-16",
  //     "content": "Dynamic routing in Next.js allows you to create pages with dynamic content based on URL parameters. This is achieved using file names with square brackets.",
  //     "image": "https://img.freepik.com/free-vector/react-native-mobile-app-abstract-concept-illustration-cross-platform-native-mobile-app-development-framework-javascript-library-user-interface-operating-system_335657-3350.jpg?t=st=1726479113~exp=1726482713~hmac=d59879ccaaf5399d869be90233d1405601d8c821cb786042f5d7b96252900e4a&w=826"
  //   },
  //   {
  //     "id": 3,
  //     "category": "DevOps",
  //     "title": "Streamlining Software Delivery with DevOps",
  //     "subheading": "Best Practices for Deploying Next.js Applications",
  //     "author": "Alice Johnson",
  //     "date": "2024-09-17",
  //     "content": "Deploying a Next.js application can be done on various platforms including Vercel, Netlify, and traditional servers. Each platform offers specific features and optimizations for Next.js apps.",
  //     "image": "https://img.freepik.com/free-vector/advanced-computer-skills-abstract-concept-illustration_335657-3877.jpg?t=st=1726479184~exp=1726482784~hmac=c1947d4cd05005770c7e29bc37f9a1a75a9cfb5f2c6f2a10eb7863c4ab48e67c&w=826"
  //   },
  //   {
  //     "id": 4,
  //     "category": "Web Development",
  //     "title": "State Management Best Practices",
  //     "subheading": "Techniques for Scalable React Applications",
  //     "author": "Emily Davis",
  //     "date": "2024-09-18",
  //     "content": "State management is a crucial part of building scalable React applications. This article explores advanced techniques for managing state in React, including context API, Redux, and Zustand.",
  //     "image": "https://img.freepik.com/free-vector/hand-drawn-flat-design-sql-illustration_23-2149245997.jpg?t=st=1726479250~exp=1726482850~hmac=df40ac554d1faa269a582558ac1a44d68a204e6ce522a2cd4c0c770b54fb834c&w=826"
  //   },
  //   {
  //     "id": 5,
  //     "category": "DevOps",
  //     "title": "DevOps: Transforming Software Development",
  //     "subheading": "Key Practices for Efficient Software Delivery",
  //     "author": "Gaurav Kandhalia",
  //     "date": "2024-10-09",
  //     "content": "This comprehensive guide explores how DevOps practices revolutionize the software delivery process by fostering collaboration between development and operations teams. It covers key aspects of DevOps, including continuous integration (CI), continuous deployment (CD), infrastructure as code (IaC), automated testing, and monitoring. The article also highlights popular tools like Jenkins, Docker, Kubernetes, and Terraform, which are essential for automating and streamlining workflows. By adopting these practices, organizations can achieve faster releases, improved system reliability, and a more efficient development lifecycle.",
  //     "image": "https://img.freepik.com/premium-photo/devops-methodology-development-operations-agil-programming-technology-concept_29488-10287.jpg?w=1060"
  //   }
  // ]


  

  const { id } = useParams();




  const BlogPost = BlogData.find(val => val.id === parseInt(id));

  let nextBlogs = [];
  const currentId = parseInt(id)

  for (let i = 1; i < 4; i++) {

    if (BlogData.length > currentId) {
      nextBlogs.push(currentId + i)
    }
  }




  const moreBlogs = BlogData.filter(blog => nextBlogs.includes(blog.id))



  if (!BlogPost) {
    return (<>No Blog Availiable</>)
  }

  return (
    <>
      <div className='flex w-4/5 mx-auto md:p-8 mt-8 md:flex-row flex-col pb-8'>
        <div className='mx-auto md:w-[60%]'>
          <div className=''>
            <div className='text-black'>
              {/* Main Heading */}
              <HeadingAndText heading1={BlogPost.title} Size={'font-extrabold text-3xl'} />

              {/* Subheading */}


              {/* Author */}
              <HeadingAndText heading1={BlogPost.author} Size={'font-extrabold text-3xl '} />

              {/* Date */}
              <HeadingAndText desc={BlogPost.date} classname={'text-lg font-bold'} />
            </div>
          </div>

          {/* Blog Image */}
          <div className='mt-4'>
            <Image path={BlogPost.image} alt={`Image for ${BlogPost.title}`} />
          </div>

          {/* Blog Content */}
          <div className='mt-4 p-4'>
            <HeadingAndText heading1={BlogPost.subheading} Size={'font-semibold '} />
          </div>
          <div className='mt-4 p-4'>
            <HeadingAndText desc={BlogPost.content} Size={'font-semibold '} />
          </div>
        </div>

        {/* Advertisement */}
        <div className='md:w-[40%] w-full hidden md:block'>
          <Advertisement classname={'w-full'} indices={2} visibilityOfAd={'hidden md:block '} visibilityOfBlog={'md:flex-col '} moreBlogs={moreBlogs} color={'black'} />
        </div>

        <div>
          {/* Mobile Image (If different) */}
          <div className=' md:hidden mt-4'>
            <Image path={"https://images.pexels.com/photos/270632/pexels-photo-270632.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"} />
          </div>
        </div>
      </div>



    </>
  )
}

export default BlogsPost