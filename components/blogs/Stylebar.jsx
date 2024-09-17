import HeadingAndText from "./HeadingAndText";


const Stylebar = ({ title }) => {
    return (
      <>
        <div className='flex justify-center items-center gap-2'>
          <div className="border-b w-[40%] border-black"></div>
          <div className='text-nowrap flex justify-center items-center pb-1'>
            <HeadingAndText desc={title} Size={'font-bold'} />
          </div>
          <div className="border-b w-[40%] border-black"></div>
        </div>
      </>
    )
  }

  export default Stylebar;