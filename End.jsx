
import React,{useEffect,useRef,useState} from 'react';
/* bg-[#CDEA68] */
function End() {
  const [rotate,setRotate] = useState(0);
  
  
      useEffect(()=>{
          window.addEventListener("mousemove",(e)=>{
              let mouseX = e.clientX;
              let mouseY = e.clientY;
  
              
              let deltaX = mouseX - window.innerHeight/2;
              let deltaY = mouseY - window.innerHeight/2;
  
              var angle = Math.atan2(deltaY, deltaX)*(180/Math.PI);
              setRotate(angle-180);
  
          })
      })

  return (
    <div  
    data-scroll-section  
    data-scroll 
    data-scroll-speed=".8"
    className='h-[100vw] w-screen bg-[#CDEA68] flex items-center justify-center'>
        
        
        <div className='w-[90vw] h-[50vw] flex items-center justify-center '>
        <div className='font-montreal font-bold uppercase text-[12vw]  leading-16 leading-none text-black text-center z-10'>
          
          Ready<br/>to start<br/> the project?

    <div
     className="eyes h-screen ">
        <div data-scroll data-scroll-speed="-0.8"  className='relative w-full h-full bg-cover bg-center '>
        <div className='absolute flex  left-1/2 -translate-x-[50%] -translate-y-[50%] gap-10 top-1/2 z-20'>
        <div className='flex items-center justify-center w-[15vw] h-[15vw] bg-white rounded-full'>
        <div className='relative w-2/3 h-2/3 bg-zinc-900 rounded-full'>
        <div className='play absolute flex top-1/2 left-1/2 text-zinc-50 -translate-x-[50%] -translate-y-[50%] text-xs'>PLAY</div>
             <div style = {{transform:`translate(-50%,-50%) rotate(${rotate}deg)`}}className='line absolute top-1/2 left-1/2 -translate-x-[50%] -translate-y-[50%] w-full h-5'>
                 <div className='w-[2vw] h-[2vw] bg-white rounded-full'>    </div>
             </div>
                  
        </div>    
        </div>
                <div className='flex items-center justify-center w-[15vw] h-[15vw] bg-white rounded-full'>
                    <div className='relative w-2/3 h-2/3 bg-zinc-900 rounded-full'>
                    <div className='play absolute text-zinc-50 flex top-1/2 left-1/2 -translate-x-[50%] -translate-y-[50%] text-xs'>PLAY</div>
             <div style = {{transform:`translate(-50%,-50%) rotate(${rotate}deg)`}}className='line absolute top-1/2 left-1/2 -translate-x-[50%] -translate-y-[50%] w-full h-5'>
                 <div className='w-[2vw] h-[2vw] bg-white rounded-full'>    </div>
             </div>
        </div>    
                </div>

        </div>
        </div> 
    
</div>
</div>

    </div>
    </div>


  )
}

export default End