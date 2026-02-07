import React from 'react'
import assets from '../assets/assets'
import { motion } from "motion/react"

//use framer motion (then get started->react) official website for animation 

const Hero = () => {
  return (
    <div
      id="hero"
      className="flex flex-col items-center gap-6
      py-20 px-4 sm:px-12 lg:px-24 xl:px-40
      text-center w-full
      text-gray-700 dark:text-white"
    >

      {/* trusted */}
      <motion.div
      initial={{opacity:0,y:20}}
      whileInView={{opacity:1,y:0}}
      transition={{duration:0.5,delay:0.7}}
      viewport={{once:true}}//to show once
      className="inline-flex items-center gap-2
        border border-gray-300 p-1.5 pr-4 rounded-full">
        <img src={assets.group_profile} className="w-20" alt="" />
        <p className="text-xs font-medium">Trusted by 10K+ people</p>
      </motion.div>

      {/* heading */}
      <motion.h1
      initial={{opacity:0,y:40}}
      whileInView={{opacity:1,y:0}}
      transition={{duration:0.6,delay:0.8}}
      viewport={{once:true}}
      className="text-4xl sm:text-5xl md:text-6xl xl:text-[84px]
        font-medium xl:leading-[95px] max-w-5xl"
      >
        Turning imagination into <br />
        <span className="bg-gradient-to-r from-[#5044E5] to-[#42D6FF]
          bg-clip-text text-transparent">
          digital
        </span>{' '}
        impact.
      </motion.h1>

      {/* subtitle */}
      <motion.p 
      initial={{opacity:0,y:30}}
      whileInView={{opacity:1,y:0}}
      transition={{duration:0.5,delay:1}}
      viewport={{once:true}}
      className="text-sm sm:text-lg font-medium
        text-[#475569] dark:text-white/75
        max-w-lg pb-3"
      >
        Creating meaningful connections and turning big ideas into interactive digital experiences
      </motion.p>

      {/* hero image */}
      <motion.div 
      initial={{opacity:0,scale:0.9}}
      whileInView={{opacity:1,scale:1}}
      transition={{duration:0.5,delay:1}}
      viewport={{once:true}}
      
      className="relative z-0 w-full flex justify-center">
        <img
          className="w-full max-w-6xl rounded-none"
          src={assets.hero_img}
          alt=""
        />

        <img
          className="absolute -top-40 -right-40
          sm:-top-100 sm:-right-70
          -z-10 dark:hidden"
          src={assets.bgImage1}
          alt=""
        />
      </motion.div>

    </div>
  )
}

export default Hero
