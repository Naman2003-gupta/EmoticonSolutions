import dynamic from 'next/dynamic';
import { FaYoutube, FaFacebookSquare, FaPinterest, FaInstagram, FaTwitter, FaPlus } from 'react-icons/fa';
import Link from 'next/link';

const HeadingAndText = dynamic(() => import('@/components/blogs/HeadingAndText'), { ssr: false });
const Stylebar = dynamic(() => import('../../components/blogs/Stylebar'), { ssr: false });
const Image = dynamic(() => import('../../components/Image'), { ssr: false });
const Button = dynamic(() => import('../../components/buttons/button'), { ssr: false });
const Input = dynamic(() => import('../../components/Input'), { ssr: false });
const Advertisement = dynamic(() => import('@/components/blogs/Advertisement'), { ssr: false });
import BlogData from '../../public/BlogData/blogData.json'


const page = () => {

  const handleChange = () => {
    // your handler logic here
  };

  return (
    <div className='w-[90%] mx-auto pb-14 mt-20'>
      <div className='flex justify-center pb-4'>
        <HeadingAndText heading1={'Blogs'} Size={'text-5xl font-extrabold'} />
      </div>

      <div className='flex flex-col mt-2 gap-5'>
        <Stylebar title={'Buy the book'} />

        <div className='md:flex'>
          <div className='md:w-[60%] md:px-6 flex flex-col gap-6'>
            <div>
              <HeadingAndText
                heading1={'Web Development'}
                Size={'text-4xl font-extrabold'}
                color1={'text-heading'}
                desc={`Web development continues to evolve rapidly, with new tools and technologies transforming the way websites and applications are built. The rise of JAMstack architecture, serverless computing, and headless CMS has revolutionized backend development, making it faster and more efficient. On the frontend, React, Vue, and Svelte dominate, with Next.js leading the charge for static site generation and server-side rendering. In addition, Web3 technologies, progressive web apps (PWAs), and AI-driven development are shaping the future, offering innovative ways to create more dynamic, secure, and engaging web experiences.`}
              />
            </div>

            <div className='flex justify-center items-center'>
              <Image
                width={''}
                height={'max-h-96'}
                path={'https://images.pexels.com/photos/6212801/pexels-photo-6212801.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'}
                alt={'Web development illustration'}
              />
            </div>

            <div className='mt-10'>
              <div>
                <HeadingAndText
                  heading1={'The Ultimate Guide to Web Development'}
                  color1={'text-heading'}
                  Size={'text-4xl font-extrabold flex'}
                  desc={'The world of web development is evolving at an incredible pace, with new technologies, frameworks, and best practices emerging each year. Whether you are a new developer experienced.'}
                />
              </div>

              <div className="mt-10 w-4/5 mx-auto">
                <HeadingAndText heading1={'Devops ?'} Size={'text-4xl font-bold'} color1={'text-heading'} desc={'DevOps is a practice that merges software development and IT operations to enhance collaboration, automate processes, and accelerate software delivery. It focuses on continuous integration and delivery (CI/CD) to improve efficiency and quality.'} />
                <Link href={'/blogs/1'}>
                  <Image
                    src="https://img.freepik.com/premium-photo/devops-methodology-development-operations-agil-programming-technology-concept_29488-10287.jpg?w=1060"
                    width={800}
                    height={400}
                    alt="DevOps Methodology"
                  />
                </Link>
              </div>

              <div className="mt-10 w-4/5 mx-auto">
                <HeadingAndText heading1={'Web Hosting ?'} Size={'text-4xl font-bold'} color1={'text-heading'} desc={'Web hosting is a service that allows individuals and organizations to make their websites accessible on the internet. It involves storing website files on servers, which provide the necessary resources for site functionality, including storage, bandwidth, and security.'} />
                <Link href={`/blogs/${2}`}>
                  <Image
                    width={'mt-4 w-full'}
                    height={'max-h-72'}
                    path={'https://img.freepik.com/free-photo/website-hosting-concept-with-screen_23-2149406775.jpg?t=st=1728369928~exp=1728373528~hmac=d48b2bbcf725d8668b07a98f82db6921d5f215bbcdcf943013f7f25f39a3b06b&w=1380'}
                    alt={'Web hosting concept'}
                  />
                </Link>
              </div>
            </div>
          </div>

          <div className='md:w-[40%]'>
            <Advertisement classname={' '} visibilityOfBlog={'hidden'} />
          </div>
        </div>

        <div className='flex gap-5 justify-center flex-col sm:flex-row'>
          {/* Other content */}
        </div>

        <div className='gap-2 border-green-700 mt-10'>
          <HeadingAndText heading1={'Essential Tools for Modern Web Development'} Size={'text-[4vw] font-extrabold leading-none'} />
          <div className='flex md:flex-row flex-col items-center justify-center flex-wrap mt-6 gap-5'>
<<<<<<< HEAD
            {BlogData.map((val, index) => {
              return (
                <div key={index} className='cursor-pointer  w-full md:w-[30%]'>{
                  console.log("val.id",val.id)
                }
                  <Link href={`/blogs/${val.id}`}>
                    <Image height={'max-h-96'} width={'w-full'} path={val.image} />
                  </Link>

                </div>
              );
            })}



=======
            {BlogData.map((val) => (
              <div key={val.id} className='cursor-pointer w-full md:w-[30%]'>
                <Link href={`/blogs/${val.id}`}>
                  <Image
                    height={'max-h-96'}
                    width={'w-full'}
                    path={val.image}
                    alt={`Blog post ${val.id}`}
                  />
                </Link>
              </div>
            ))}
>>>>>>> 6c92f8bd121f4fce3d1411768aba059598ab4593
          </div>
        </div>

        <div className='flex justify-center mt-10'>
          <Button title={'Explore more...'} />
        </div>
      </div>
    </div>
  );
};

export default page;