const HeadingAndText = ({ heading1, desc, Size,classname,heading2,color }) => {

  const title =heading1? heading1.split(' ') : [' '];
  const middleIndex = Math.floor(title.length/2);
  const title1 = title.slice(0,middleIndex).join(' ')
  const title2 = title.slice(middleIndex).join(' ')
  
      return (
        <>
          <div className={`   gap-2`}>
            <div className={`flex ${Size} gap-2  flex-wrap leading-tight`} >
              <span className={` `}>{title1}{heading2}</span>
              <span className={`text-heading${
        color ? `text-${color}` : ''
      }`}>{title2}</span>
            </div>
            <div className=' mt-3'>
              <span className={`${classname} `}>{desc}</span>
            </div>
          </div>
        </>
      )
    }
  
    export default HeadingAndText;