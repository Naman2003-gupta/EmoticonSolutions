import React from 'react'
import Image from '../../components/Image'
import Input from '../../components/Input'
import Button from '../../components/buttons/button'
import { FaYoutube , FaFacebookSquare ,FaPinterest,FaInstagram,FaTwitter,FaPlus} from "react-icons/fa";
import { ST } from 'next/dist/shared/lib/utils';

const HeadingAndText = ({heading1,desc,heading2,Size,color1,color2})=>{
  return (<>
      <div className={ `text-center flex flex-col gap-2 `}>
     <div className='flex justify-center gap-4 text-4xl font-extrabold text-heading'>
     <span className={`${color1} `}>{heading1}
          </span>
          <span className={` ${color1}`}>{heading2}</span>

     
      </div>
      <div className='text-center text-blue-700'>
        <span className={`${color2} ${Size}`}>{desc}</span>
      </div>
           </div>
  </>)
}

const Stylebar = ({title})=>{
  return (<>
   <div className='flex  justify-center items-center gap-2'>
    <div className="border-b w-[40%]  border-black "></div>
    <div className='text-nowrap   flex justify-center items-center pb-1'>
    <HeadingAndText desc={title} Size={'font-bold '} />
    </div>
   
    <div className=" border-b w-[40%] border-black"></div>
    </div>
  </>)
}

const page = () => {

  const handleChange = ()=>{

  }
 
  return (
<>
<div className='w-4/5 mx-auto pb-14 mt-20'>
  
  <div>
    <HeadingAndText heading1={'Blogs'} />
  </div>

<div>
<div className=' flex flex-col gap-5  border-green-700 '>
   
   <Stylebar title={'Buy the book '}/>

 <div className=' flex'>
 <div className=' w-[68%] md:px-6'>
   <HeadingAndText heading1={'Web'} heading2={'Development'} color1={'text-heading'} color2={'text-blue-500'} desc={'hii are you all we are kreativan technologies '}/>

<div className=' flex justify-center items-center '>
 <Image width={''} height={'max-h-96'} path={'https://img.freepik.com/premium-photo/it-manager-ai-researcher-department-abstract-design_1297153-16299.jpg?w=826'}/>
</div>


<div className='mt-10'>
<HeadingAndText heading1={'The Ultimate Guide to Web Development in 2024: Trends, Tools, and Best Practices'} color1={'text-heading'} heading2={''} desc={'The world of web development is evolving at an incredible pace, with new technologies, frameworks, and best practices emerging each year. Whether you are a new developer or an experienced professional, staying updated on the latest trends and tools is essential to building dynamic, responsive, and future-proof websites. In this blog post, we will cover the essentials of web development in 2024, from emerging trends to the best tools you can use. '}/>
</div>

<div>
  <HeadingAndText heading1={'What is Web Development?'} desc={''}/>

<div className=''>
<Image path={'https://images.pexels.com/photos/270632/pexels-photo-270632.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'} height={'max-h-92'}/>
</div>

</div>
   </div>
  
   <div className='md:w-[30%] '>
<div className=''>
<Stylebar title={'Advertisement'}/>
<div className=' flex flex-col gap-6 w-4/5 mx-auto  shadow-custom1 mt-4'>
  <Image path={'https://img.freepik.com/free-vector/seo-concept-retro-symbol-isolated_98292-4572.jpg?t=st=1726477485~exp=1726481085~hmac=8a1251949e2544f4f0fd546979ff02698b1fa5461592a49c01982410ccfa485a&w=826'} shadow={'shadow-custom1 '} />
  <Image path={'https://img.freepik.com/premium-psd/virus-bug-website-creative-development-3d_66255-2002.jpg?w=826'} />
  <Image path={'https://img.freepik.com/premium-photo/3d-flat-icon-public-relations-specialist-with-microphone-notes-whimsical-background-busine_980716-400106.jpg?w=740'}  />
</div>
</div>
<div className='mt-20'>
<Stylebar title={'Follow The Journey'}/>
<div className='flex justify-center items-center gap-2 bg-black text-white mt-10 w-3/4 mx-auto rounded  py-2 px-1 '>
<div className=' '>
<FaInstagram />
</div>
<div className=' mb-2 text-nowrap'>
<HeadingAndText Size={'text-white'} desc={'Follow on Instagram'}/>
</div>
</div>
</div>
</div>
 </div>



<div className='  gap-2  border-green-700'>
  <HeadingAndText heading1={'Essential Tools for Modern Web Development'}/>
  <div className=' flex' >
  <div  className='w-[33%]'><Image height={'min-h-20'} width={'w-full'} path={'https://img.freepik.com/free-vector/react-native-mobile-app-abstract-concept-illustration-cross-platform-native-mobile-app-development-framework-javascript-library-user-interface-operating-system_335657-3350.jpg?t=st=1726479113~exp=1726482713~hmac=d59879ccaaf5399d869be90233d1405601d8c821cb786042f5d7b96252900e4a&w=826'}/></div>
  <div  className='w-[33%]'><Image height={'min-h-20'} width={'w-full'} path={'https://img.freepik.com/free-vector/advanced-computer-skills-abstract-concept-illustration_335657-3877.jpg?t=st=1726479184~exp=1726482784~hmac=c1947d4cd05005770c7e29bc37f9a1a75a9cfb5f2c6f2a10eb7863c4ab48e67c&w=826'}/></div>
<div className=' w-[33%]'><Image height={'min-h-20'} path={'https://img.freepik.com/free-vector/hand-drawn-flat-design-sql-illustration_23-2149245997.jpg?t=st=1726479250~exp=1726482850~hmac=df40ac554d1faa269a582558ac1a44d68a204e6ce522a2cd4c0c770b54fb834c&w=826'} width={'w-full'}/></div>


  </div>
</div>





<div className='w-4/5  mx-auto'>
<HeadingAndText heading1={'What is SEO?'} heading2={''} color1={'text-heading'} desc={'Search Engine Optimization (SEO) is the process of enhancing your website to improve its visibility on search engines. The higher your site ranks in search results, the more likely users are to visit it. SEO involves optimizing both on-page and off-page elements to make your website more search-engine-friendly.'} 
/>
</div>

    <div className='flex  gap-14 '>
    <div className=' w-[33%] flex justify-center items-center'><Image width={''} height={''} path={'https://img.freepik.com/free-vector/search-engines-concept-illustration_114360-2531.jpg?t=st=1726480209~exp=1726483809~hmac=fa29668031b31d06e5f9ab97b2c002ccc81ba6853c6cc5775267f59f7e79f72d&w=826'}/></div>
    <div className='w-[33%] flex justify-center items-center '><Image width={'w-full'} height={''} path={'https://img.freepik.com/free-vector/illustration-searching-website_53876-36921.jpg?t=st=1726480117~exp=1726483717~hmac=234796dd3ac1fb023e2a503f15d56895149d1c1d1f774e470a67adcf10439732&w=826'}/></div>
    <div className='w-[33%] flex justify-center items-center'><Image width={'w-full'} height={''} path={'https://www.rd.com/wp-content/uploads/sites/2/2017/09/Google-Reveals-What-The-Most-Searched-For-%E2%80%9CHow-To%E2%80%99s%E2%80%9D-Are-via-google.com_.jpg'}/></div>
    </div>
  </div>

  <div className=' flex flex-col gap-10  border-red-700'>
    <div className='text-center'>
      <HeadingAndText heading1={'Follow :'} color1={'text-heading'}/>
    </div>

    <div className=' text-3xl flex justify-center text-blue-500 gap-3'>
    <FaTwitter  />
    <FaInstagram />
    <FaPinterest />
    <FaYoutube />
    <FaFacebookSquare />
    <FaPlus />
    </div>

    <div>
    <div className='text-center '>
      <HeadingAndText heading1={'Subscribe'} color1={'text-heading'} desc={"We ll keep you updated with travel news, inspiration and giveaway"}/>
    </div>

<div className='flex flex-col gap-4 pb-4'>

<form action="" method='post'>
<div className='mt-4'>
<Input type={'text'} name={'name'} id={'name'} placeholder={'Enter your name'}  required={false} />
</div>
<div className='mt-4'>
<Input type={'email'} name={'email'} id={'email'} placeholder={'Enter your email'}  required={false} />
</div>

<div className='flex justify-center mt-4'>
<Button size={'w-28 p-3'} name={'Subscribe'} />
</div>
</form>
</div>

    </div>


    <div className='flex flex-col gap-10  border-black'>
<div className='text-center'> <HeadingAndText heading2={'You may also enjoy:'}/></div>

<div className=' flex gap-2 text-center'>
<div className='w-1/2'>
<Image path={'https://img.freepik.com/free-vector/startup-isometric-concept_1284-10902.jpg?t=st=1726470421~exp=1726474021~hmac=71e84356dd7e3a05928e4ddd62120aa2d7558704beb400f99717feb51f5c607e&w=826'}/>
<HeadingAndText desc={'What do in Taipei for Your...'}/>
</div>
<div className='w-1/2 '>
<Image path={'https://img.freepik.com/free-vector/digital-marketing-isometric-flowchart-with-people-working-business-plan-3d-vector-illustration_1284-29973.jpg?t=st=1726470502~exp=1726474102~hmac=7cfaa17ce93eddf947af3b94824f8b052b51231fe9b1a68e90000b8b164af094&w=826'}/>
<HeadingAndText desc={'checking in to The Lalu Sun moon..'}/>
</div>
</div>
    </div>

<Stylebar title={'Buy the Book '}/>

<div className='w-4/5 mx-auto flex justify-center'>
<Image path={'https://img.freepik.com/premium-psd/development-program-coding-creativity-idea-innovation-3d_66255-2693.jpg?w=826'} height={'max-h-96'} />
</div>

<div className=' border-black'>
<Stylebar title={'Get paid to Travel'}/>
<div className='text-center  flex flex-col gap-10' style={{backgroundImage:`url('')`,backgroundRepeat:'no-repeat',backgroundPosition:'center', backgroundSize:'cover'}}>
  <div>   <p className='text-8xl font-extrabold text-heading'>Master Class</p></div>
  <div><p className='text-5xl text-heading'>GET PAID TO TRAVEL</p></div>
  <div>
    <p className='text-lg text-blue-500'>build a brand , build a cult following and get paid to travel</p>
  </div>
</div>

<div className='mt-8  md:w-1/2 mx-auto'>
  <Image path={'https://img.freepik.com/free-vector/illustration-social-media-concept_53876-18383.jpg?t=st=1726480459~exp=1726484059~hmac=5f2c72aac17a76d721c7ed94a64f911366c9026fbed4ddbd8fdf7fad440263d6&w=826'}></Image>
</div>
<div className='flex justify-center items-center p-5' style={{backgroundImage:`url('')`,backgroundRepeat:'no-repeat',backgroundPosition:'center', backgroundSize:'cover'}}>
 <Button/>
</div>
</div>
  </div>
</div>
  {/* <div className=' border-green-700 '>
<div className=''>
<Stylebar title={'Advertisement'}/>
<div className=' flex flex-col gap-6'>
  <Image path={'https://img.freepik.com/free-vector/illustration-social-media-concept_53876-36965.jpg?t=st=1726471420~exp=1726475020~hmac=591611e5bb29da573ad801b45c5dee0478ff6ffe1c16ecbd770fa836365787a3&w=826'} />
  <Image path={'https://img.freepik.com/free-vector/gradient-devops-illustration_23-2149373211.jpg?t=st=1726471299~exp=1726474899~hmac=784a35a2e75158619927029713e7cc7179d6258b3dcc2c555d1ea85f34a419ab&w=826'} />
  <Image path={'https://img.freepik.com/premium-photo/group-people-working-lab-with-blue-screen-that-says-technology_1097192-97775.jpg?w=826'} />
</div>
</div>
<div className='mt-20'>
<Stylebar title={'Follow The Journey'}/>
<div className='flex justify-center items-center gap-2 bg-black text-white mt-10 w-[35%] mx-auto rounded  py-2 px-1'>
<div className=' '>
<FaInstagram />
</div>
<div className=' mb-2'>
<HeadingAndText Size={'text-white'} desc={'Follow on Instagram'}/>
</div>
</div>
</div>
</div> */}
</div>
</>
  )
}

export default page