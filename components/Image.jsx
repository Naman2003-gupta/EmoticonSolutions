import React from 'react'

function Image({path,width,height}) {
  return (
<img src={path} alt=""  className={`${width} ${height}`} />
  )
}

export default Image