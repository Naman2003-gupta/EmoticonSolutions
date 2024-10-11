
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
            path:'https://img.freepik.com/free-photo/programming-background-with-person-working-with-codes-computer_23-2150010125.jpg?t=st=1728622621~exp=1728626221~hmac=b00d52eb2be41e098eeea077c992732a846286cb991feb86943baf419560b73f&w=1060',
            heading1:'Web Dev',
            Size:'text-4xl font-extrabold justify-center',
             
        },
        {
            path:'https://img.freepik.com/free-photo/social-media-marketing-concept-marketing-with-applications_23-2150063134.jpg?t=st=1728622668~exp=1728626268~hmac=bb8656a6756e41295ff821532b8d4124d7df4900ed3f7a16c34513b2157f9115&w=1060',
            heading1:'Digital Marketing',
            Size:'text-4xl font-extrabold justify-center',
           
        },
        {
            path:'https://img.freepik.com/free-photo/beautiful-landscape-contained-photo-frame_23-2149443178.jpg?t=st=1728622538~exp=1728626138~hmac=5ae38639a32773c21dae10c8fa4df81166c378a2c45d30350b6bff076b24c727&w=1060',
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