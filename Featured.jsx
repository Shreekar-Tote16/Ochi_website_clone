
import {motion, useAnimation} from 'framer-motion'
import React, { useState } from 'react'


function Featured () {

    const cards = [
  useAnimation(),
  useAnimation(),
  useAnimation(),
  useAnimation()
];


    const handleHover = (index)=>{
      cards[index].start({y: "0%"});
  };
   const handleHoverEnd = (index) => {
    cards[index].start({y:"100%"});
   };

  return (
    <div data-scroll data-scroll-section className='w-screen min-h-screen'>
      <div className='px-5 pt-14 text-3xl font-extralight font-montreal'>
        <h1>Featured Projects</h1>
      </div>

      <div className='border-t-[1px] mt-8 border-zinc-100 w-full'></div>
<div className='contain -mb-6'>
      <div className='top-1/2 bottom-1/2 translate-x-[2.5%] translate-y-[50%]'>
        <div className='w-2 h-2  rounded-full bg-zinc-100 mt-10 '>
          <div className='text-sm  uppercase font-thin translate-x-[2vw] -translate-y-[26%]  whitespace-nowrap font-montreal'>
            salience labs</div>
            </div>
        </div>

        <div className='top-1 bottom-5 translate-x-[51vw] -translate-y-[550%]'>
        <div className='w-2 h-2  rounded-full bg-zinc-100 mt-10'>
          <div className='text-sm uppercase font-thin translate-x-[2vw] -translate-y-[26%]  whitespace-nowrap font-montreal'>
            cardboard spaceship</div>
          </div>
        </div>
</div>
      
      <div className='px-5 relative '>
        <div className='cards w-full flex gap-2'>
         
          <motion.div 
          onHoverStart={()=>handleHover(0)}
          onHoverEnd={()=>handleHoverEnd(0)}
     

          className='cardcontainer relative rounded-xl w-1/2 h-[40vw]'>
            <img
              className='w-full h-full object-cover rounded-xl'
              src='https://ochi.design/wp-content/uploads/2025/02/Salience_Website_cover-663x551.png'
              alt='img1'
            />
            <div className='absolute  flex  justify-center items-center top-1/2  left-1/2  -translate-y-12 z-50 text-center space-y-3'>
            <div className='  text-[#CDEA68] text-[7vw] overflow-hidden whitespace-nowrap font-founders font-bold uppercase tracking-tight'>
             
              {'SALIENCE LABS'.split('').map((item, index) => (
                <motion.span 
                key={index}
                initial={{y:"100%"}} 
                animate={cards[0]}
                transition={{
                  ease:[0.9, 0, 1, 1],
                  duration:0.25,
                  delay: index*0.02}} 
                className="inline-block">
                  {item === ' ' ? '\u00A0' : item}</motion.span>
              ))}
            </div>
            </div>
          </motion.div>
     
          <motion.div 
          onHoverStart={()=>handleHover(1)}
          onHoverEnd={()=>handleHoverEnd(1)}
  
          className='cardcontainer relative rounded-xl w-1/2 h-[40vw]'>
            <img
              className='w-full h-full object-cover rounded-xl'
              src='https://ochi.design/wp-content/uploads/2024/08/CS_Website_1-663x551.png'
              alt='img2'
            />
           <div className='flex absolute justify-center top-1/2   -translate-y-12 whitespace-nowrap z-50 text-center space-y-3'>
            <div className=' absolute flex overflow-hidden text-[#CDEA68] text-[7vw] font-founders font-bold uppercase tracking-tight'>
              {'CARDBOARD SPACESHIP'.split('').map((item, index) => (
                <motion.span 
                key={index}
                initial={{y:"100%"}} 
                animate={cards[1]}
                transition={{
                  ease:[0.9, 0, 1, 1],
                  duration:0.25,
                  delay: index*0.02}} 
                className="inline-block" >
                  {item === ' ' ? '\u00A0' : item}</motion.span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
</div>
           
      <div className='flex w-full px-5 gap-5 mt-1'>
        <div className='w-1/2 h-[40vw] rounded-xl'>
          <div className='flex gap-2 mt-4'>
            <div className='border-[1px] h-[2.5vw] w-28 py-3 font-extralight rounded-full flex justify-center items-center font-montreal border-zinc-100 whitespace-nowrap text-xs'>
              BRAND IDENTITY
            </div>
            <div className='border-[1px] h-[2.5vw] w-20 py-3 rounded-full flex justify-center items-center font-montreal border-zinc-100 whitespace-nowrap text-xs'>
              PITCH DECK
            </div>
          </div>
        </div>

        <div className='w-1/2 h-[40vw] rounded-xl'>
          <div className='flex gap-2 mt-4'>
            <div className='border-[1px] h-[2.5vw] w-32 py-3 font-extralight rounded-full flex justify-center items-center font-montreal border-zinc-100 whitespace-nowrap text-xs'>
              BRANDED TEMPLATE
            </div>
            <div className='border-[1px] h-[2.5vw] w-24 py-3 rounded-full flex justify-center items-center font-montreal border-zinc-100 whitespace-nowrap text-xs'>
              SALES DECK
            </div>
          </div>
          <div className='mt-2 border-[1px] h-[2.5vw] w-40 py-3 rounded-full flex justify-center items-center font-montreal border-zinc-100 whitespace-nowrap text-xs'>
            SOCIAL MEDIA TEMPLATES
          </div>
        </div>
      </div>

<div className='contain -mb-6 -mt-[28vw]'>
      <div className='top-1/2 bottom-1/2 translate-x-[2.5%] translate-y-[10%]'>
        <div className='w-2 h-2  rounded-full bg-zinc-100  '>
          <div className='text-sm  uppercase font-thin translate-x-[2vw] -translate-y-[26%]  whitespace-nowrap font-montreal'>
            AH2 & MATT HORN</div>
            </div>
        </div>

        <div className='top-1 bottom-5 translate-x-[51vw] -translate-y-[550%]'>
        <div className='w-2 h-2  rounded-full bg-zinc-100 mt-10'>
          <div className='text-sm uppercase font-thin translate-x-[2vw] -translate-y-[26%]  whitespace-nowrap font-montreal'>
            FYDE</div>
          </div>
        </div>
</div>
 <div className='px-5 relative '>
        <div className='cards w-full flex gap-2'>
         
          <motion.div
          onHoverStart={()=>handleHover(2)}
          onHoverEnd={()=>handleHoverEnd(2)}
          
          className='cardcontainer mb-20 relative rounded-xl w-1/2 h-[40vw]'>
            <img
              className='w-full h-full object-cover rounded-xl'
              src='https://ochi.design/wp-content/uploads/2024/08/Frame-481692-1-663x551.png'
              alt='img3'
            />
         
<div className='absolute flex  top-1/2 translate-x-64  -translate-y-20 z-50 text-center space-y-3'>
            <h1 className='overflow-hidden text-[#CDEA68] text-[7vw]  whitespace-nowrap font-founders font-bold uppercase tracking-tight'>
              {'AH2 & MATT HORN'.split('').map((item, index) => (
                <motion.span 
                key={index}
                 initial={{y:"100%"}} 
                animate={cards[2]}
                transition={{
                  ease:[0.9, 0, 1, 1],
                  duration:0.25,
                  delay: index*0.02}} 
                className="inline-block" 
                >{item === ' ' ? '\u00A0' : item}
                </motion.span>
              ))}
            </h1>
            </div>
 </motion.div>
          <motion.div
          onHoverStart={()=>handleHover(3)}
          onHoverEnd={()=>handleHoverEnd(3)}
          
          className='cardcontainer relative rounded-xl w-1/2 h-[40vw]'>
            <img
              className='w-full h-full object-cover rounded-xl'
              src='https://ochi.design/wp-content/uploads/2025/02/Fyde_Front-1-663x551.png'
              alt='img4'
            />
            <div className='absolute flex justify-center top-72 left-1 -translate-y-10 -translate-x-1/2  whitespace-nowrap z-50 text-center space-y-3'>
            <h1 className=' overflow-hidden text-[#CDEA68] text-[7vw] font-founders font-bold uppercase tracking-tight'>
              {'FYDE'.split('').map((item, index) => (
                <motion.span 
                key={index}
                initial={{y:"100%"}} 
                animate={cards[3]}
                transition={{
                  ease:[0.9, 0, 1, 1],
                  duration:0.25,
                  delay: index*0.02}} 
                className="inline-block" >
                  {item === ' ' ? '\u00A0' : item}
                </motion.span>

                
              ))}
            </h1>

          </div>
        </motion.div>
      
      
          </div>
          </div>
          </div>
    
  )

}
export default Featured

