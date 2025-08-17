import { motion } from 'framer-motion';
import React from 'react';
import { FaArrowUpLong } from "react-icons/fa6"; 

function LandingPage() {
  
  return (
    <div data-scroll data-scroll-section data-scroll-speed=" -.3" className='w-full h-[55vh] bg-zinc-900 pt-1'>
      <div className='h-screen textstructure mt-30 mb-44 px-5 space-y-[1vw]'>

        {["We Create", "Eye Opening", "Presentations"].map((item, index) => (
          <div key={index} className='masker'>
            <div className='w-fit flex items-center'>
              {index === 1 && (
                <motion.div initial = {{width: 0 }} animate={{width:"9vw"}} transition = {{ease: [0.76, 0, 0.24, 1],duration: 1}}className='w-[8vw] h-[5.2vw]  relative top-[0.4vw] rounded-md bg-cover' 
                 style={{ backgroundImage: `url('https://ochi.design/wp-content/uploads/2022/04/content-image01.jpg')` }}></motion.div>
              )}
              <h1 className="mr-[4vw] flex items-center uppercase text-[7.5vw] leading-[6vw] tracking-tighter font-foundersGroteskXCondensed font-bold">
                {item}
              </h1>
            </div>
          </div>
        ))}

        <div className='border-t-[1px] text-[1.5vw] border-zinc-800 flex gap-5 justify-between items-center mt-28 py-3 px-[6vw]'>
          {["For public and private companies", "From the first pitch to IPO"].map((item, index) => (
            <p key={index} className='text-md font-light tracking-tight leading-none'>
              {item}
            </p>
          ))}
          <div className='start flex items-center gap-5'>
            <div className='text-[1.5vw] px-3 py-2 border-[2px] border-zinc-400 font-light gap-1 text-md uppercase rounded-full'>
              Start the project
            </div>
            <div className='w-[3vw] h-[3vw] flex items-center justify-center border-[1px] border-zinc-500 rounded-full'>
              <span className='rotate-[45deg]'>
                <FaArrowUpLong />
              </span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

export default LandingPage;
