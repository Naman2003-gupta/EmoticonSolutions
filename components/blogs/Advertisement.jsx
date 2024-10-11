
import Link from 'next/link'
import React from 'react'
import Image from '../../components/Image'
import HeadingAndText from '../../components/blogs/HeadingAndText'
import Stylebar from '../../components/blogs/Stylebar'
import {  FaInstagram } from 'react-icons/fa';
import Button from '../../components/buttons/button'



function Advertisement({classname,visibilityOfBlog,visibilityOfAd,indices,color,moreBlogs=[]}) {

    const ad = [
        {
            path:'https://images.pexels.com/photos/546819/pexels-photo-546819.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
            heading1:'Web Dev',
            Size:'text-4xl font-extrabold justify-center',
             
        },
        {
            path:'https://images.pexels.com/photos/267350/pexels-photo-267350.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
            heading1:'Digital Marketing',
            Size:'text-4xl font-extrabold justify-center',
           
        },
        {
            path:'https://images.pexels.com/photos/1595385/pexels-photo-1595385.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
            heading1:'Follow The Journey',
            Size:'text-4xl font-extrabold justify-center',
           
        }
    ]

  return (

          <div className={`${classname}   `}>
            <Stylebar title={'Advertisement'} />
            <div className={`flex flex-col gap-6  md:w-4/5  shadow-custom2 md:shadow-custom1 mt-4 px-2 pb-2  mx-auto`}>
<div className={`   ${visibilityOfAd}  `}>
    
{
                ad.map((val,index)=>{
                    return (<>
                   <div key={index} className={`${indices === index && index === 2 ? 'hidden' : ''} `}>
                   <HeadingAndText heading1={val.heading1} Size={val.Size} color={color}  />
             
             <Image path={val.path}  width={'max-h-48 mx-auto'} />
                   </div>
                    </>)
                })
            }



</div>
              
         <div className={`${visibilityOfBlog} pb-4  mt-4  text-center`}>
          <span className='text-lg font-bold'>Next Blogs</span>
          {
            !moreBlogs.length ? (
              <h3>No more Blogs Availiable</h3>
            ):  ''
          }
                    {
                        moreBlogs.map((val,index)=>{
                            return (<>
                            <div key={index} className='mt-2'>
                                <div className='text-center '>
                                    <p className='text-sm font-semibold'>{val.title}</p>
                                </div>
                          <div className='flex justify-center mt-4  mx-auto '>
                       <div className='cursor-pointer w'>
                     <Link href={`/blogs/${val.id}`}>
                     <Image path={val.image} width={'  '} height={'max-h-48'}/>
                     </Link>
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
              <div className='flex justify-center gap-2 text-white mt-10 lg:w-3/4 mx-auto rounded  px-1 '>
                <span className='text-4xl flex justify-center items-center  rounded-lg bg-gradient-to-r from-[#833ab4] via-[#fd1d1d] to-[#fcb045]'> <FaInstagram /></span>
                <div className='flex  justify-center items-center '>
                 <Link href="https://www.instagram.com/solutionsemoticon/profilecard/?igsh=dXFiZ21tcnVmcHp6">
                 <Button name={'Follow on Instagram'} size={' py-2 leading-tight px-2 font-semibold '} />
                 </Link>
                </div>
              </div>
            </div>
          </div>
  
  )
}

export default Advertisement