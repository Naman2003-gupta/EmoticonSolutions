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
      <div className='text-center text-blue-500'>
        <span className={`${color2}`}>{desc}</span>
      </div>
           </div>
  </>)
}

const Stylebar = ({title})=>{
  return (<>
   <div className='flex  justify-center items-center gap-2'>
    <div className="border-b w-[35%] border-black "></div>
   <div className='text-blue-500 font-bold text-lg flex pb-2'>
   <HeadingAndText desc={title} />
   </div>
    <div className=" border-b w-[35%] border-black"></div>
    </div>
  </>)
}

const page = () => {

  const handleChange = ()=>{

  }
 
  return (
<>
<div className='w-[90%] mx-auto'>
<div className='border-2 flex flex-col gap-5'>
   
   <Stylebar title={'Buy the book '}/>

    <HeadingAndText heading1={'Web'} heading2={'Development'} color1={'text-heading'} color2={'text-blue-500'} desc={'hii are you all we are kreativan technologies '}/>

   <div className='border-2'>
    <Image width={'w-full'} height={'min-h-20'} path={'https://img.freepik.com/premium-photo/it-manager-ai-researcher-department-abstract-design_1297153-16299.jpg?w=826'}/>
   </div>


   <HeadingAndText heading1={'Hello'} color1={'text-heading'} heading2={'world'} desc={'hii are you all we are kreativan technologies '}/>


    <HeadingAndText heading1={'Hello'} heading2={'world'} desc={'hii are you all we are kreativan technologies '}/>

<div className='border-2 flex gap-2'>
<div  className='w-1/2'><Image height={'min-h-20'} width={'w-full'} path={'https://img.freepik.com/free-vector/html5-programming-internet-website-development-web-application-engineering-script-writing-html-code-optimization-programmer-fixing-bugs_335657-2678.jpg?t=st=1726467629~exp=1726471229~hmac=27707b37065bafdfe4ccae912ee52ec15e7a281548ee22ea14da94c767d299d1&w=826'}/></div>
<div className='w-1/2 border-2'><Image height={'min-h-20'} path={'https://img.freepik.com/free-vector/flat-design-illustration-web-developers_23-2148817995.jpg?uid=R110537133&ga=GA1.1.1393843524.1724482606'} width={'w-full'}/></div>

</div>

<div className='border-2'>
<Image width={'w-full'} path={'https://images.pexels.com/photos/16587314/pexels-photo-16587314/free-photo-of-webpage-of-chatgpt-a-prototype-ai-chatbot-is-seen-on-the-website-of-openai-on-a-smartphone-examples-capabilities-and-limitations-are-shown.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'} height={''}/>
</div>



<HeadingAndText heading1={'Seo'} heading2={''} color1={'text-heading'} desc={'hii are you all we are kreativan technologies '}/>

    <div className='flex flex-col gap-14'>
    <div><Image width={'w-full'} height={''} path={'https://img.freepik.com/premium-photo/seo-search-engine-optimization-process-with-magnification-glass-design-concept_992054-306.jpg?w=826'}/></div>
    <div><Image width={'w-full'} height={''} path={'https://cdn.pixabay.com/photo/2017/12/09/21/33/sunset-3008779_1280.jpg'}/></div>
    <div><Image width={'w-full'} height={''} path={'https://www.rd.com/wp-content/uploads/sites/2/2017/09/Google-Reveals-What-The-Most-Searched-For-%E2%80%9CHow-To%E2%80%99s%E2%80%9D-Are-via-google.com_.jpg'}/></div>
    </div>
  </div>

  <div className='border-2 border-black flex flex-col gap-10'>
    <div className='text-center'>
      <HeadingAndText heading1={'Follow :'} color1={'text-heading'}/>
    </div>

    <div className='border-2 border-black text-3xl flex justify-center text-blue-500 gap-3'>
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

<div className='border-2 border-black flex flex-col gap-4 pb-4'>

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


    <div className='flex flex-col gap-10'>
<div className='text-center'> <HeadingAndText heading2={'You may also enjoy:'}/></div>

<div className='border-2 border-black flex gap-2 text-center'>
<div className='w-1/2'>
<Image path={'https://www.wallpapertip.com/wmimgs/108-1088409_information-technology-wallpaper-technology-news.jpg'}/>
<HeadingAndText desc={'What do in Taipei for Your...'}/>
</div>
<div className='w-1/2 '>
<Image path={'https://www.wallpapertip.com/wmimgs/108-1088409_information-technology-wallpaper-technology-news.jpg'}/>
<HeadingAndText desc={'checking in to The Lalu Sun moon..'}/>
</div>
</div>
    </div>

<Stylebar title={'Buy the Book '}/>

<div className='w-4/5 mx-auto'>
<Image path={'https://elements-resized.envatousercontent.com/elements-cover-images/cc4a2ed9-93b0-4ed8-aaef-9e59458eef71?w=2038&cf_fit=scale-down&q=85&format=auto&s=b945939f91ddebb4ec9abb1f0fff9c17cccd891b4ac9b83e21ec80a9f2da6b15'} />
</div>

<div>
<Stylebar title={'Get paid to Travel'}/>
<div className='text-center py-24 flex flex-col gap-10' style={{backgroundImage:`url('https://cdn.vectorstock.com/i/1000v/39/24/white-blue-technology-background-vector-20643924.jpg')`,backgroundRepeat:'no-repeat',backgroundPosition:'center', backgroundSize:'cover'}}>
  <div>   <p className='text-8xl font-extrabold'>Master Class</p></div>
  <div><p className='text-5xl'>GET PAID TO TRAVEL</p></div>
  <div>
    <p className='text-lg'>build a brand , build a cult following and get paid to travel</p>
  </div>
</div>

<div className='mt-8'>
  <Image path={'https://thumbs.dreamstime.com/z/growth-chart-digital-technology-rise-up-concept-134938489.jpg'}></Image>
</div>
<div className='flex justify-center items-center p-5' style={{backgroundImage:`url('https://cdn.vectorstock.com/i/1000v/39/24/white-blue-technology-background-vector-20643924.jpg')`,backgroundRepeat:'no-repeat',backgroundPosition:'center', backgroundSize:'cover'}}>
 <Button/>
</div>
</div>

<div className='mt-20'>
<Stylebar title={'Advertisement'}/>
</div>
<div className='mt-20'>
<Stylebar title={'Follow The Journey'}/>
<div className='flex justify-center items-center gap-2 bg-black text-white mt-10 w-[35%] mx-auto rounded  py-2 px-1'>
<div>
<FaInstagram />
</div>
<div>
<HeadingAndText Size={''} desc={'Follow on Instagram'}/>
</div>
</div>
</div>


 
  </div>
</div>
</>
  )
}

export default page