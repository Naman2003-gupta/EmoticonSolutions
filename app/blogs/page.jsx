import dynamic from 'next/dynamic';
import { FaYoutube, FaFacebookSquare, FaPinterest, FaInstagram, FaTwitter, FaPlus } from 'react-icons/fa';
import Link from 'next/link';

const HeadingAndText = dynamic(() => import('@/components/blogs/HeadingAndText'), { ssr: false });
const Stylebar = dynamic(() => import('../../components/blogs/Stylebar'), { ssr: false });
const Image = dynamic(() => import('../../components/Image'), { ssr: false });
const Button = dynamic(() => import('../../components/buttons/button'), { ssr: false });
const Input = dynamic(() => import('../../components/Input'), { ssr: false });
const Advertisement = dynamic(() => import('@/components/blogs/Advertisement'), { ssr: false });


const page = () => {
  const DevTools = [
    {
      id: 3,
      path: 'https://img.freepik.com/free-vector/react-native-mobile-app-abstract-concept-illustration-cross-platform-native-mobile-app-development-framework-javascript-library-user-interface-operating-system_335657-3350.jpg?t=st=1726479113~exp=1726482713~hmac=d59879ccaaf5399d869be90233d1405601d8c821cb786042f5d7b96252900e4a&w=826',
    },
    {
      id: 4,
      path: 'https://img.freepik.com/free-vector/advanced-computer-skills-abstract-concept-illustration_335657-3877.jpg?t=st=1726479184~exp=1726482784~hmac=c1947d4cd05005770c7e29bc37f9a1a75a9cfb5f2c6f2a10eb7863c4ab48e67c&w=826',
    },
    {
      id: 5,
      path: 'https://img.freepik.com/free-vector/hand-drawn-flat-design-sql-illustration_23-2149245997.jpg?t=st=1726479250~exp=1726482850~hmac=df40ac554d1faa269a582558ac1a44d68a204e6ce522a2cd4c0c770b54fb834c&w=826',
    },
   
  ];

  const handleChange = () => {
    // your handler logic here
  };

  return (
    <div className='w-[90%] mx-auto pb-14 mt-20 '>
      <div className='flex justify-center pb-4'>
        <HeadingAndText heading1={'Blogs'} Size={'text-5xl font-extrabold '} />
      </div>

      <div className='flex flex-col mt-2 gap-5'>
        <Stylebar title={'Buy the book'} />

        <div className='md:flex'>
          <div className='md:w-[60%] md:px-6 flex flex-col gap-6'>
            <div>
              <HeadingAndText
                heading1={'Web Development'}
                Size={'text-4xl font-extrabold '}
                color1={'text-heading'}
                desc={`**Web Development: The Latest Trends and Innovations**

Web development continues to evolve rapidly, with new tools and technologies transforming the way websites and applications are built. The rise of **JAMstack architecture**, **serverless computing**, and **headless CMS** has revolutionized backend development, making it faster and more efficient. On the frontend, **React**, **Vue**, and **Svelte** dominate, with **Next.js** leading the charge for static site generation and server-side rendering. In addition, **Web3** technologies, **progressive web apps (PWAs)**, and **AI-driven development** are shaping the future, offering innovative ways to create more dynamic, secure, and engaging web experiences.`}
              />
            </div>

            <div className='flex justify-center items-center'>
              <Image width={''} height={'max-h-96'} path={'https://images.pexels.com/photos/6212801/pexels-photo-6212801.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'} />
            </div>

            <div className='mt-10'>
              <div>
                <HeadingAndText
                  heading1={'The Ultimate Guide to Web Development'}
                  heading2={''}
                  color1={'text-heading'}
                  Size={'text-4xl font-extrabold flex'}
                  desc={'The world of web development is evolving at an incredible pace, with new technologies, frameworks, and best practices emerging each year. Whether you are a new developer experienced.'}
                />
              </div>

              <div className="mt-10 w-4/5 mx-auto">
                <HeadingAndText heading1={'Devops ?'} Size={'text-4xl font-bold'} heading2={''} color1={'text-heading'} desc={'**DevOps** is a practice that merges software development and IT operations to enhance collaboration, automate processes, and accelerate software delivery. It focuses on continuous integration and delivery (CI/CD) to improve efficiency and quality.'} />
                <Link href={'/blogs/1'}     >   
          <Image
            src="https://img.freepik.com/premium-photo/devops-methodology-development-operations-agil-programming-technology-concept_29488-10287.jpg?w=1060"
            width={800}
            height={400}
            alt="DevOps Methodology"
          />
       
      </Link>


              </div>
              <div className="mt-10 w-4/5 mx-auto ">
                <HeadingAndText heading1={'Web Hosting ?'} Size={'text-4xl font-bold'} heading2={''} color1={'text-heading'} desc={'**Web hosting** is a service that allows individuals and organizations to make their websites accessible on the internet. It involves storing website files on servers, which provide the necessary resources for site functionality, including storage, bandwidth, and security. Web hosting services can range from shared hosting for small websites to dedicated servers for larger enterprises.'} />
                <Link href={`/blogs/${2}`}>
                  <Image width={'mt-4 w-full'} height={'max-h-72'} path={'https://img.freepik.com/free-photo/website-hosting-concept-with-screen_23-2149406775.jpg?t=st=1728369928~exp=1728373528~hmac=d48b2bbcf725d8668b07a98f82db6921d5f215bbcdcf943013f7f25f39a3b06b&w=1380'} />
                </Link>
              </div>
            </div>

            <div></div>
          </div>

          <div className='md:w-[40%]'>
            <Advertisement classname={' '} visibilityOfBlog={'hidden'} />
          </div>
        </div>

        <div className='flex gap-5 justify-center flex-col sm:flex-row border-2 border-black'>
          {/* <div className=''>
            <HeadingAndText heading1={'What is Web Dev ?'} Size={'text-2xl md:text-4xl font-extrabold flex '} desc={''} />

            <div className='cursor-pointer border-2 border-black'>
              <Link href={`/blogs/3`}>
                <Image path={'https://images.pexels.com/photos/270632/pexels-photo-270632.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'} height={'max-h-60'} />
              </Link>
            </div>
          </div>
          <div className=''>
            <HeadingAndText heading1={'What is App Dev ?'} Size={'text-2xl md:text-4xl font-extrabold flex '} desc={''} />

            <div className='cursor-pointer'>
              <Link href={`/blogs/4`}>
                <Image path={'https://img.freepik.com/free-vector/app-development-banner_33099-1720.jpg?t=st=1728368717~exp=1728372317~hmac=c04ee9dc0b2244a9fbbbe2cab4665619ae3707b472ff1e34faedf78d19261317&w=996'} height={'max-h-60'} />
              </Link>
            </div>
          </div>
          <div className=''>
            <HeadingAndText heading1={'What is DevOps ?'} Size={'text-2xl md:text-4xl font-extrabold flex '} desc={''} />

            <div className='cursor-pointer'>
              <Link href={`/blogs/5`}>
                <Image path={'https://img.freepik.com/premium-photo/devops-concept-software-development-it-operations-agile-programming_29488-8910.jpg?w=1060'} height={'max-h-60'} />
              </Link>
            </div>
          </div> */}

          
    
        </div>
        <div className='gap-2 border-green-700 mt-10 border-2'>
          <HeadingAndText heading1={'Essential Tools for Modern Web Development'} Size={'text-[4vw] font-extrabold leading-none '} />
          <div className='flex md:flex-row flex-col justify-center gap-5 mt-6 border-2 border-black'>
          {DevTools.map((val, index) => {
              return (
                <div className='cursor-pointer border-2'>
                   <Link href={`/blogs/${val.id}`} key={val.id}>
                  <Image height={'max-h-96'} width={''} path={val.path} />
                </Link>

                </div>
                            );
            })}
           

            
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
