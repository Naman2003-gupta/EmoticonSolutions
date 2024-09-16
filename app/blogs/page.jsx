import React from 'react'
import Image from '../../components/Image'
import Input from '../../components/Input'
import Button from '../../components/buttons/button'
import { FaYoutube , FaFacebookSquare ,FaPinterest,FaInstagram,FaTwitter,FaPlus} from "react-icons/fa";
import { ST } from 'next/dist/shared/lib/utils';

const HeadingAndText = ({heading1,desc,heading2,Size,color1,color2})=>{
  return (<>
      <div className={ `text-center flex flex-col text-4xl font-extrabold gap-2`}>
        <span className={`${color1}`}>{heading1}
          <span className={` ${color2}`}>{heading2}</span>
          </span>
     
      </div>
      <div className='text-center'>
        <span>{desc}</span>
      </div>
  </>)
}

const Stylebar = ({title})=>{
  return (<>
   <div className='flex  justify-center items-center gap-2'>
    <div className=" border-b w-[35%] border-black "></div>
   <div className=''>
   <HeadingAndText desc={title}/>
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
<div className='w-4/5 mx-auto'>
<div className='border-2 flex flex-col gap-5'>
   
   <Stylebar title={'Buy the book '}/>

    <HeadingAndText heading1={'Hello'} heading2={'world'} desc={'hii are you all we are kreativan technologies '}/>

   <div className='border-2'>
    <Image width={'w-full'} height={'min-h-20'} path={'https://wallpaperaccess.com/full/829018.jpg'}/>
   </div>


   <HeadingAndText heading1={'Hello'} heading2={'world'} desc={'hii are you all we are kreativan technologies '}/>


    <HeadingAndText heading1={'Hello'} heading2={'world'} desc={'hii are you all we are kreativan technologies '}/>

<div className='border-2 flex gap-2'>
<div  className='w-1/2'><Image height={'min-h-20'} width={'w-full'} path={'https://wallpapercave.com/wp/wp9225784.jpg'}/></div>
<div className='w-1/2'><Image height={'min-h-20'} path={'https://wallpapercave.com/wp/wp9225784.jpg'} width={'w-full'}/></div>

</div>

<div className='border-2'>
<Image width={'w-full'} path={'https://wallpaperaccess.com/full/210938.jpg'} height={''}/>
</div>



<HeadingAndText heading1={'Hello'} heading2={'world'} desc={'hii are you all we are kreativan technologies '}/>

    <div className='flex flex-col gap-14'>
    <div><Image width={'w-full'} height={''} path={'https://getwallpapers.com/wallpaper/full/a/f/0/1160349-top-tech-hd-wallpapers-1920x1080.jpg'}/></div>
    <div><Image width={'w-full'} height={''} path={'https://getwallpapers.com/wallpaper/full/a/f/0/1160349-top-tech-hd-wallpapers-1920x1080.jpg'}/></div>
    <div><Image width={'w-full'} height={''} path={'https://getwallpapers.com/wallpaper/full/a/f/0/1160349-top-tech-hd-wallpapers-1920x1080.jpg'}/></div>
    </div>
  </div>

  <div>
    <div className='text-center'>
      <HeadingAndText heading1={'Follow :'}/>
    </div>

    <div className='border-2 border-black text-2xl flex justify-center gap-3'>
    <FaTwitter  />
    <FaInstagram />
    <FaPinterest />
    <FaYoutube />
    <FaFacebookSquare />
    <FaPlus />
    </div>

    <div>
    <div className='text-center '>
      <HeadingAndText heading1={'Subscribe'} desc={"We ll keep you updated with travel news, inspiration and giveaway"}/>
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