

import React from 'react'
import Image from '../../components/Image'
import HeadingAndText from '../../components/blogs/HeadingAndText'
import Stylebar from '../../components/blogs/Stylebar'
import {  FaInstagram } from 'react-icons/fa';
import Button from '../../components/buttons/button'
import { m } from 'framer-motion';
function Advertisement({classname,visibilityOfBlog,visibilityOfAd,indices,color}) {

    const ad = [
        {
            path:'https://img.freepik.com/free-vector/seo-concept-retro-symbol-isolated_98292-4572.jpg?t=st=1726477485~exp=1726481085~hmac=8a1251949e2544f4f0fd546979ff02698b1fa5461592a49c01982410ccfa485a&w=826',
            heading1:'Web Dev',
            Size:'text-4xl font-extrabold justify-center',
             
        },
        {
            path:'https://img.freepik.com/premium-psd/virus-bug-website-creative-development-3d_66255-2002.jpg?w=826',
            heading1:'Digital Marketing',
            Size:'text-4xl font-extrabold justify-center',
           
        },
        {
            path:'https://img.freepik.com/premium-photo/3d-flat-icon-public-relations-specialist-with-microphone-notes-whimsical-background-busine_980716-400106.jpg?w=740',
            heading1:'Follow The Journey',
            Size:'text-4xl font-extrabold justify-center',
           
        }
    ]
    const recentBlogs  = [
        {
            path:'https://img.freepik.com/premium-photo/3d-flat-icon-public-relations-specialist-with-microphone-notes-whimsical-background-busine_980716-400106.jpg?w=740',
            title:'blog'
        },
        {
            path:'https://img.freepik.com/premium-photo/3d-flat-icon-public-relations-specialist-with-microphone-notes-whimsical-background-busine_980716-400106.jpg?w=740',
            title:'blog'
        },
        {
            path:'https://img.freepik.com/premium-photo/3d-flat-icon-public-relations-specialist-with-microphone-notes-whimsical-background-busine_980716-400106.jpg?w=740',
            title:'blog'
        },
    ]
  return (

          <div className={`${classname}   `}>
            <Stylebar title={'Advertisement'} />
            <div className={`flex flex-col gap-6  md:w-4/5 mx-auto shadow-custom2 md:shadow-custom1 mt-4 `}>
<div className={`   ${visibilityOfAd} `}>
    
{
                ad.map((val,index)=>{
                    return (<>
                   <div key={index} className={`${indices === index && index === 2 ? 'hidden' : ''}`}>
                   <HeadingAndText heading1={val.heading1} Size={val.Size} color={color}  />
             
             <Image path={val.path}  />
                   </div>
                    </>)
                })
            }



</div>
              
         <div className={`${visibilityOfBlog} pb-4  mt-4 border-2`}>
                    {
                        recentBlogs.map((val,index)=>{
                            return (<>
                            <div key={index} className='border-2 border-black'>
                                <div className='text-center '>
                                    <p className='text-xl font-semibold'>{val.title}</p>
                                </div>
                          <div className='flex justify-center  w-4/6 mx-auto md:w-[35%]'>
                       <div>
                       <Image path={val.path} width={'  '}/>
                       </div>
                          </div>
                            </div>
                            </>)
                        })
                    }
               </div>       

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
  
  )
}

export default Advertisement