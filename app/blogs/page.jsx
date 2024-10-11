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
  // const DevTools = [
  //   {
  //     id: 3,
  //     path: 'https://img.freepik.com/free-photo/hologram-projector-screen-with-cloud-system-technology_53876-108502.jpg?t=st=1728623294~exp=1728626894~hmac=7adaa3a10d4ccfc0a7963b45626fe3ece5b6f94f3d89a25fe3f1b42c11a3f48d&w=1060',
  //   },
  //   {
  //     id: 4,
  //     path: 'https://img.freepik.com/free-photo/person-front-computer-working-html_23-2150040416.jpg?t=st=1728623191~exp=1728626791~hmac=2bc8a2d7b0da3e214fb7e54809ddafbce0f007587633eb8ef12860e8d4b02115&w=1060',
  //   },
  //   {
  //     id: 5,
  //     path: 'https://img.freepik.com/free-photo/digital-cloud-data-storage-digital-concept-cloudscape-digital-online-service-global-network-database-backup-computer-infrastructure-technology-solution_90220-1046.jpg?t=st=1728623224~exp=1728626824~hmac=d2560dc763c2f5c479309a64a91aa91cb219f7e2c439ad77d43400b391a6b8ff&w=1060',
  //   },
   
  // ];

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
                desc={`Web development continues to evolve rapidly, with new tools and technologies transforming the way websites and applications are built. The rise of JAMstack architecture, serverless computing, and headless CMS has revolutionized backend development, making it faster and more efficient. On the frontend, React, Vue, and Svelte dominate, with Next.js leading the charge for static site generation and server-side rendering. In addition, Web3 technologies, progressive web apps (PWAs), and AI-driven development are shaping the future, offering innovative ways to create more dynamic, secure, and engaging web experiences.`}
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

        <div className='flex gap-5 justify-center flex-col sm:flex-row '>
        
          
    
        </div>
        <div className='gap-2 border-green-700 mt-10 '>
          <HeadingAndText heading1={'Essential Tools for Modern Web Development'} Size={'text-[4vw] font-extrabold leading-none '} />
          <div className='flex md:flex-row flex-col justify-center flex-wrap mt-6 gap-5'>
          {BlogData.map((val, index) => {
        
              return (
                <div className='cursor-pointer  w-[30%]'>{
                  console.log("val.id",val.id)
                }
                   <Link href={`/blogs/${val.id}`} key={val.id}>
                  <Image height={'max-h-96'} width={'w-full'} path={val.image} />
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
