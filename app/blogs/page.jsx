import React from 'react'
import Image from '../../components/Image'
import Input from '../../components/Input'

import { FaYoutube , FaFacebookSquare ,FaPinterest,FaInstagram,FaTwitter,FaPlus} from "react-icons/fa";

const HeadingAndText = ({heading1,desc,heading2})=>{
  return (<>
      <div className='text-3xl'>
        <span>{heading1}
          <span className='text-heading font-extrabold '>{heading2}</span>
          </span>
     
      </div>
      <div className=''>
        <span>{desc}</span>
      </div>
  </>)
}

const page = () => {
  return (
<>
<div>
      <div></div><span></span><div></div>
     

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

<div>
<form action="">
<Input type={'text'} name={'name'} id={'name'} placeholder={'Enter your name'} value={''} required={false} />
</form>

</div>

      </div>
    </div>
</>
  )
}

export default page