const HeadingAndText = ({ heading1, desc, heading2, Size, color1, color2 }) => {
    return (
      <>
        <div className={`text-center flex flex-col gap-2`}>
          <div className='flex justify-center gap-4 text-4xl font-extrabold text-heading'>
            <span className={`${color1}`}>{heading1}</span>
            <span className={` ${color1}`}>{heading2}</span>
          </div>
          <div className='text-center text-blue-700'>
            <span className={`${color2} ${Size}`}>{desc}</span>
          </div>
        </div>
      </>
    )
  }

  export default HeadingAndText;