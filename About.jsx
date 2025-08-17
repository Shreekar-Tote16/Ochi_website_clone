import { div } from "framer-motion/client";
import React from "react";
import { FaArrowUpLong } from "react-icons/fa6";

function About() {
  return (
    <div className="relative ">
    <div 
      data-scroll 
      
      className="w-full  bg-[#CDEA68] text-black rounded-tl-3xl rounded-tr-3xl rounded-bl-3xl rounded-br-3xl"
    >
      <h1 className="text-[4vw] leading-[4.4vw] pt-16 pb-8 font-montreal px-4 tracking-tighter">
        Ochi is a strategic presentation agency for forward-thinking businesses
        that need to raise funds, sell products, explain complex ideas, and
        hire great people.
      </h1>

      <div className="w-full h-0 border-t-2 border-y-zinc-950 pb-4 border-opacity-15"></div>

      <div className="px-5 flex gap-5">
        <div className="w-1/3 text-[1.7vw]">
          <p>What you can expect:</p>
        </div>
        <div className="w-2/4 text-[1.7vw] pr-28 pb-10">
          <p>
            We partner with the companies and startups who make the world go round —
            they drive the net-zero economy, revolutionize crypto treasury
            management, build photonic chips, and open Michelin-starred restaurants.
            <br/><br/>
            We believe the mix of strategy and design (with a bit of coffee) is what
            makes your message clear, convincing, and captivating.
          </p>
        </div>
      </div>

      <div className="w-full h-0 border-t-2 border-y-zinc-950 pt-5 border-opacity-15"></div>

      <div className="pl-3">
        <div className="ml-3 text-[4vw] text-black pb-3">Our approach:</div>
        <div className="ml-3 flex items-center bg-black text-white rounded-full px-[1vw] py-[1vw] w-fit h-fit gap-5">
          <span className="text-xs font-montreal font-medium pl-2">READ MORE</span>
          <div className="rotate-45 w-8 h-8 bg-white text-black rounded-full flex items-center justify-center">
            <FaArrowUpLong size={16} />
          </div>
        </div>
      </div>

      <div className="px-3 flex justify-end">
        <div className="w-[35vw] h-[25vw] bg-black rounded-xl mb-10"></div>
      </div>
    </div>
    </div>
  );
}

export default About;
