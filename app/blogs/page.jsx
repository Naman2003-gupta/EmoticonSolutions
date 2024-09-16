"use client"
import dynamic from 'next/dynamic';
import { FaYoutube, FaFacebookSquare, FaPinterest, FaInstagram, FaTwitter, FaPlus } from 'react-icons/fa';
// import Button from '../../components/buttons/button';
// import Input from '../../components/Input';
import { motion } from 'framer-motion';
// import Image from '../../components/Image'

// Dynamically import components with SSR disabled
const MotionImage = dynamic(() => import('../../components/Image'), { ssr: false });
const HeadingAndText = dynamic(() => import('@/components/blogs/HeadingAndText'), { ssr: false });
const Stylebar = dynamic(() => import('../../components/blogs/Stylebar'), { ssr: false });
const Image = dynamic(() => import('../../components/Image'), { ssr: false });
const Button = dynamic(() => import('../../components/buttons/button'), { ssr: false });

// Dynamically import the Input component with SSR disabled
const Input = dynamic(() => import('../../components/Input'), { ssr: false });



const page = () => {

  const handleChange = () => {
    // your handler logic here
  }

  return (
    <div className='w-4/5 sm:border-4 border-red-700 mx-auto pb-14 mt-20'>
      <div>
        <HeadingAndText heading1={'Blogs'} />
      </div>

      <div className='flex flex-col gap-5 border-green-700'>
        <Stylebar title={'Buy the book'} />

        <div className='md:flex'>
          <div className='md:w-[68%] md:px-6'>
            <HeadingAndText
              heading1={'Web'}
              heading2={'Development'}
              color1={'text-heading'}
              color2={'text-blue-500'}
              desc={'hii are you all we are kreativan technologies'}
            />

            <div className='flex justify-center items-center'>
              <Image width={''} height={'max-h-96'} path={'https://img.freepik.com/premium-photo/it-manager-ai-researcher-department-abstract-design_1297153-16299.jpg?w=826'} />
            </div>

            <div className='mt-10'>
              <HeadingAndText
                heading1={'The Ultimate Guide to Web Development in 2024: Trends, Tools, and Best Practices'}
                color1={'text-heading'}
                heading2={''}
                desc={'The world of web development is evolving at an incredible pace, with new technologies, frameworks, and best practices emerging each year. Whether you are a new developer or an experienced professional, staying updated on the latest trends and tools is essential to building dynamic, responsive, and future-proof websites. In this blog post, we will cover the essentials of web development in 2024, from emerging trends to the best tools you can use.'}
              />
            </div>

            <div>
              <HeadingAndText heading1={'What is Web Development?'} desc={''} />
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <Image path={'https://images.pexels.com/photos/270632/pexels-photo-270632.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'} height={'max-h-92'} />
              </motion.div>
            </div>
          </div>

          <div className='md:w-[30%]'>
            <Stylebar title={'Advertisement'} />
            <div className='flex flex-col gap-6 md:w-4/5 mx-auto shadow-custom2 md:shadow-custom1 mt-4'>
              <HeadingAndText heading1={'Seo'} />
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <Image path={'https://img.freepik.com/free-vector/seo-concept-retro-symbol-isolated_98292-4572.jpg?t=st=1726477485~exp=1726481085~hmac=8a1251949e2544f4f0fd546979ff02698b1fa5461592a49c01982410ccfa485a&w=826'} shadow={'shadow-custom1'} />
              </motion.div>
              <HeadingAndText heading1={'Web Development'} />
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <Image path={'https://img.freepik.com/premium-psd/virus-bug-website-creative-development-3d_66255-2002.jpg?w=826'} />
              </motion.div>
              <HeadingAndText heading1={'Digital Marketing'} />
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <Image path={'https://img.freepik.com/premium-photo/3d-flat-icon-public-relations-specialist-with-microphone-notes-whimsical-background-busine_980716-400106.jpg?w=740'} />
              </motion.div>
            </div>

            <div className='mt-20'>
              <Stylebar title={'Follow The Journey'} />
              <div className='flex justify-center items-center gap-2 text-blue-500 mt-10 lg:w-3/4 mx-auto rounded py-2 px-1'>
                <span className='text-5xl'> <FaInstagram /></span>
                <div className='flex pb-2 justify-center items-center'>
                  <Button name={'Follow on Instagram'} size={'py-2 leading-tight px-2 font-semibold'} />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className='gap-2 border-green-700 mt-10'>
          <HeadingAndText heading1={'Essential Tools for Modern Web Development'} />
          <div className='md:flex '>
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Image height={'min-h-20'} width={'md:w-[33%]'} path={'https://img.freepik.com/free-vector/react-native-mobile-app-abstract-concept-illustration-cross-platform-native-mobile-app-development-framework-javascript-library-user-interface-operating-system_335657-3350.jpg?t=st=1726479113~exp=1726482713~hmac=d59879ccaaf5399d869be90233d1405601d8c821cb786042f5d7b96252900e4a&w=826'} />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Image height={'min-h-20'} width={'md:w-[33%]'} path={'https://img.freepik.com/free-vector/advanced-computer-skills-abstract-concept-illustration_335657-3877.jpg?t=st=1726479184~exp=1726482784~hmac=c1947d4cd05005770c7e29bc37f9a1a75a9cfb5f2c6f2a10eb7863c4ab48e67c&w=826'} />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Image height={'min-h-20'} width={'md:w-[33%]'} path={'https://img.freepik.com/free-vector/hand-drawn-flat-design-sql-illustration_23-2149245997.jpg?t=st=1726479250~exp=1726482850~hmac=df40ac554d1faa269a582558ac1a44d68a204e6ce522a2cd4c0c770b54fb834c&w=826'} />
            </motion.div>
          </div>
        </div>

        <div className='w-4/5 mx-auto'>
          <HeadingAndText heading1={'What is SEO?'} heading2={''} color1={'text-heading'} desc={'Search Engine Optimization (SEO) is the process of enhancing your website to improve its visibility on search engines. The higher your site ranks in search results, the more likely users are to visit it. SEO involves optimizing both on-page and off-page elements to make your website more search-engine-friendly.'} />
        </div>

        <div className='flex flex-col md:w-4/5 mx-auto gap-14 justify-center items-center'>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Image width={'md:w-[33%]'} height={''} path={'https://img.freepik.com/free-vector/search-engines-concept-illustration_114360-2531.jpg?t=st=1726480209~exp=1726483809~hmac=fa29668031b31d06e5f9ab97b2c002ccc81ba6853c6cc5775267f59f7e79f72d&w=826'} />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Image width={'md:w-[33%]'} height={''} path={'https://img.freepik.com/free-vector/illustration-searching-website_53876-36921.jpg?t=st=1726480117~exp=1726483717~hmac=234796dd3ac1fb023e2a503f15d56895149d1c1d1f774e470a67adcf10439732&w=826'} />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Image width={'md:w-[33%]'} height={''} path={'https://www.rd.com/wp-content/uploads/sites/2/2017/09/Google-Reveals-What-The-Most-Searched-For-%E2%80%9CHow-To%E2%80%99s%E2%80%9D-Are-via-google.com_.jpg'} />
          </motion.div>
        </div>

        <div className='flex flex-col gap-10 border-red-700'>
          <HeadingAndText heading1={'Follow :'} color1={'text-heading'} />
          <div className='text-3xl flex justify-center text-blue-500 gap-3'>
            <FaTwitter />
            <FaInstagram />
            <FaPinterest />
            <FaYoutube />
            <FaFacebookSquare />
            <FaPlus />
          </div>

          <div className='text-center'>
            <HeadingAndText heading1={'Contact Us'} color1={'text-heading'} desc={"We’ll keep you updated with travel tips, ideas, and news."} />
          </div>

          <div className='flex flex-col gap-4 pb-4 border-2 shadow-custom2 pt-12 px-6'>
            <form action="" method='post'>
              <div className='mt-4'>
                <Input type={'text'} name={'name'} id={'name'} placeholder={'Enter your name'} width={'w-4/5'} required={false} />
              </div>
              <div className='mt-4'>
                <Input type={'email'} name={'email'} id={'email'} placeholder={'Enter your email'} required={false} />
              </div>
              <div className='flex justify-center mt-4'>
                <Button size={'w-28 p-3 semi-bold'} name={'Submit '} />
              </div>
            </form>
          </div>

          <div className='w-4/5 mx-auto text-center'>
            <HeadingAndText heading1={'Travel With Us'} color1={'text-heading'} desc={'Get the latest offers, travel inspiration, and news directly to your inbox.'} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default page;
