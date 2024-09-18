const HeadingAndText = ({ heading1, desc, Size,classname }) => {

  const title =heading1? heading1.split(' ') : [' '];
  const middleIndex = Math.floor(title.length/2);
  const title1 = title.slice(0,middleIndex).join(' ')
  const title2 = title.slice(middleIndex).join(' ')
  
      return (
        <>
          <div className={`   gap-2`}>
            <div className={`flex ${Size}   flex-wrap leading-tight`} >
              <span className={` `}>{title1}</span>
              <span className={`text-heading `}>{title2}</span>
            </div>
            <div className=' mt-3'>
              <span className={`${classname} `}>{desc}</span>
            </div>
          </div>
        </>
      )
    }
  
    export default HeadingAndText;