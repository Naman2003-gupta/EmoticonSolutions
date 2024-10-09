"use client"
import React from 'react'
import { motion } from 'framer-motion';


function Image({path,width,height,shadow}) {
  return (
    <>
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
<img src={path} alt=""  className={`${width} ${height} rounded-md`}
 loading="lazy" 
/>
 
              </motion.div>
    </>
 )
}

export default Image