
import dynamic from 'next/dynamic';
import { FaYoutube, FaFacebookSquare, FaPinterest, FaInstagram, FaTwitter, FaPlus } from 'react-icons/fa';

import Link from 'next/link';


const HeadingAndText = dynamic(() => import('@/components/blogs/HeadingAndText'), { ssr: false });
const Stylebar = dynamic(() => import('../../components/blogs/Stylebar'), { ssr: false });
const Image = dynamic(() => import('../../components/Image'), { ssr: false });
const Button = dynamic(() => import('../../components/buttons/button'), { ssr: false });


const Input = dynamic(() => import('../../components/Input'), { ssr: false });
import Advertisement from '@/components/blogs/Advertisement';

const page = () => {

  const DevTools = [
    {
      id:2,
      path:'https://img.freepik.com/free-vector/react-native-mobile-app-abstract-concept-illustration-cross-platform-native-mobile-app-development-framework-javascript-library-user-interface-operating-system_335657-3350.jpg?t=st=1726479113~exp=1726482713~hmac=d59879ccaaf5399d869be90233d1405601d8c821cb786042f5d7b96252900e4a&w=826'
    },
    {
      id:3,
      path:'https://img.freepik.com/free-vector/advanced-computer-skills-abstract-concept-illustration_335657-3877.jpg?t=st=1726479184~exp=1726482784~hmac=c1947d4cd05005770c7e29bc37f9a1a75a9cfb5f2c6f2a10eb7863c4ab48e67c&w=826'
    },
    {
      id:4,
      path:'https://img.freepik.com/free-vector/hand-drawn-flat-design-sql-illustration_23-2149245997.jpg?t=st=1726479250~exp=1726482850~hmac=df40ac554d1faa269a582558ac1a44d68a204e6ce522a2cd4c0c770b54fb834c&w=826'
    },
  ]



  const handleChange = () => {
    // your handler logic here
  }

  return (
    <div className='w-[90%] mx-auto pb-14 mt-20 '>
      <div className='  flex justify-center pb-4'>
        <HeadingAndText heading1={'Blogs'} Size={'text-5xl font-extrabold '} />
      </div>

      <div className='flex flex-col mt-2 gap-5 '>
        <Stylebar title={'Buy the book'} />

        <div className='md:flex  '>
          <div className='md:w-[60%] md:px-6  flex flex-col gap-6 border-2'>
         <div className='  '>
         <HeadingAndText
              heading1={'Web'}
              Size={'text-4xl font-extrabold '}
              heading2={'Development'}
              color1={'text-heading'}
              
              desc={`**Web Development: The Latest Trends and Innovations**

Web development continues to evolve rapidly, with new tools and technologies transforming the way websites and applications are built. The rise of **JAMstack architecture**, **serverless computing**, and **headless CMS** has revolutionized backend development, making it faster and more efficient. On the frontend, **React**, **Vue**, and **Svelte** dominate, with **Next.js** leading the charge for static site generation and server-side rendering. In addition, **Web3** technologies, **progressive web apps (PWAs)**, and **AI-driven development** are shaping the future, offering innovative ways to create more dynamic, secure, and engaging web experiences.`}
                
            />
         </div>

            <div className='flex justify-center items-center border-2'>
              <Image width={''} height={'max-h-96'} path={'https://img.freepik.com/premium-photo/it-manager-ai-researcher-department-abstract-design_1297153-16299.jpg?w=826'} />
            </div>

            <div className='mt-10 '>
             <div className='text-center'>
             <HeadingAndText
                heading1={'The Ultimate Guide to Web Development  '}
                heading2={' in  2024: Trends, Tools, and Best Practices'}
                color1={'text-heading'}
               Size={'text-4xl font-extrabold flex  '}
               
                desc={'The world of web development is evolving at an incredible pace, with new technologies, frameworks, and best practices emerging each year. Whether you are a new developer or an experienced professional, staying updated on the latest trends and tools is essential to building dynamic, responsive, and future-proof websites. In this blog post, we will cover the essentials of web development in 2024, from emerging trends to the best tools you can use.'}
              />
             </div>
            </div>

         
          </div>

        
       <div className=' md:w-[40%]'>
       <Advertisement classname={' '} visibilityOfBlog={'hidden'} />
       </div>

        </div>

        <div className=' flex gap-2'>
        <div className=' '>
              <HeadingAndText heading1={'What is Web Dev ?'} Size={'text-4xl font-extrabold flex '} desc={''} />
             
            
            <div className='cursor-pointer' >
            <Link href={`/blogs/1`}>
          
            <Image  path={'https://images.pexels.com/photos/270632/pexels-photo-270632.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'} height={'max-h-92'} />
                    </Link>
            </div>
        
              
               
            </div>
        <div className=' '>
              <HeadingAndText heading1={'What is Web Dev ?'} Size={'text-4xl font-extrabold flex '} desc={''} />
             
            
            <div className='cursor-pointer' >
            <Link href={`/blogs/1`}>
          
            <Image  path={'https://images.pexels.com/photos/270632/pexels-photo-270632.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'} height={'max-h-92'} />
                    </Link>
            </div>
        
              
               
            </div>
        </div>

        <div className='gap-2 border-green-700 mt-10 '>
          <HeadingAndText heading1={'Essential Tools for Modern Web Development'} Size={'text-[4vw] font-extrabold leading-none '}  />
          <div className='md:flex mt-6 '>
            {
              DevTools.map((val,index)=>{
                return <Link href={`/blogs/${val.id}`} key={val.id}>
                  <Image height={'min-h-20'} width={''}  path={val.path} />
                </Link> 
              })
            }
       
            
          </div>
        </div>

        <div className='w-4/5 mx-auto'>
          <HeadingAndText heading1={'What is SEO?'} Size={'text-4xl font-bold'} heading2={''} color1={'text-heading'} desc={'Search Engine Optimization (SEO) is the process of enhancing your website to improve its visibility on search engines. The higher your site ranks in search results, the more likely users are to visit it. SEO involves optimizing both on-page and off-page elements to make your website more search-engine-friendly.'} />
        </div>

        <div className='flex flex-col md:flex-row mx-auto gap-14 justify-center items-center'>
        
    <div className="">
    <Image width={''} height={''} path={'https://img.freepik.com/free-vector/search-engines-concept-illustration_114360-2531.jpg?t=st=1726480209~exp=1726483809~hmac=fa29668031b31d06e5f9ab97b2c002ccc81ba6853c6cc5775267f59f7e79f72d&w=826'} />
    </div>
          
        
           <div className="">
           <Image width={''} height={''} path={'https://img.freepik.com/free-vector/illustration-searching-website_53876-36921.jpg?t=st=1726480117~exp=1726483717~hmac=234796dd3ac1fb023e2a503f15d56895149d1c1d1f774e470a67adcf10439732&w=826'} />
           </div>
          
        
            <div className="">
            <Image width={''} height={''} path={'https://img.freepik.com/free-photo/about-us-page-information-story-brand-concept_53876-120793.jpg?t=st=1726489307~exp=1726492907~hmac=0282f76e48e114216f2a33141489e495f002407ceb20baa349e50562657bc1c7&w=1060'} />
            </div>
          
        </div>

        <div className='flex flex-col gap-10 border-red-700'>
          <HeadingAndText heading1={'Follow :'} Size={'text-4xl font-bold '}  />
          <div className='text-4xl flex justify-center text-blue-500 gap-3'>
            <FaTwitter />
            <FaInstagram />
            <FaPinterest />
            <FaYoutube />
            <FaFacebookSquare />
            <FaPlus />
          </div>

          <div className='text-center '>
            <HeadingAndText heading1={'Contact Us'} Size={'text-4xl font-bold '}  desc={"We’ll keep you updated with travel tips, ideas, and news."} />
          </div>

       <div className='md:flex '>
       <div className='flex flex-col gap-4 pb-4  shadow-custom2 pt-12 px-6 lg:w-2/3 '>
            <form action="" method='post'>
              <div className='mt-4'>
                <Input type={'text'} name={'name'} id={'name'} placeholder={'Enter your name'} width={'w-4/5'} required={false} />
              </div>
              <div className='mt-4'>
                <Input type={'email'} name={'email'} id={'email'} placeholder={'Enter your email'} required={false} />
              </div>
              <div className='border-2 mt-4 p-4 '>
                <textarea name="message" placeholder='Give your feedback' id="" cols="30" rows="5" className='w-full focus:outline-none '></textarea>
              </div>
              <div className='flex justify-center mt-4'>
                <Button size={'w-28 p-3 semi-bold'} name={'Submit '} />
              </div>
             
            </form>
          </div>
          <div className='md:w-1/4  flex justify-center items-center top-0 right-0 w-4/5 mt-6 mx-auto '>
            <Image path={'https://img.freepik.com/free-vector/flat-design-customer-support-concept-illustrated_52683-59663.jpg?t=st=1726572121~exp=1726575721~hmac=b71f9313d5e656bfdfca51326dcf91aaadccc2d7ca74461d8ca75c1efd477e2d&w=740'}/>
          </div>
       </div>

        </div>
      </div>
    </div>
  );
}

export default page;
