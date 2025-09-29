import React, { useEffect, useState } from 'react'
import right from '/Icones/arrow-right-circle.svg'
import left from '/Icones/arrow-left-circle (1).svg'
import Slidar from './Slidar'

const Carousel = ({children :ToSlidar}) => {
    const [cur, setCur] = useState(0);

    function previousImage(){
         setCur((cur)=>cur==0?ToSlidar.length-1:cur-1);
    }

    function nextImage(){
         setCur((cur) => cur === ToSlidar.length - 1 ? 0 : cur + 1);
    }

    useEffect(()=>{
        const auto = setInterval(nextImage,3000);
        return(()=>{
            clearInterval(auto);
        });
    },[]);

  return (
    <>
    <div className='flex justify-center items-center'>
        <div className='w-[40%] rounded-xl overflow-hidden shadow-xl relative group'>
            <div className='flex transition-transform duration-500 ease-in-out' style={{transform: `translateX(-${cur*100}%)`}} >
                {ToSlidar}
            </div>
            <div>
                <div className='flex absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 
                items-center justify-between p-2 w-full opacity-0 group-hover:opacity-70 transition-opacity
                duration-500 ease-in-out'>
                    <button onClick={previousImage}><img src={left} alt="leftIcon" className='bg-none rounded-full cursor-pointer'/></button>
                    <button onClick={nextImage}><img src={right} alt="rightIcon" className='bg-none rounded-full cursor-pointer'/></button>    
                </div>
                <div className='absolute bottom-4 left-0 right-0  flex items-center justify-center gap-2'>
                    {ToSlidar.map((_,i)=>(
                        <div className={`transition-all duration-300 ease-in-out p-1 bg-white rounded-full 
                            w-1 h-1:${cur == i?"p-4":"opacity-50"}`} key={i}></div>
                    ))}
                </div>
            </div>
        </div>
    </div>
    <div className='flex items-center justify-center mt-5 gap-4'>
        <div>
            <div>
                <p className='text-[50px] text-pink-500'>4.7</p>
            </div>
        </div>
        <div className='flex flex-col border-l-4 border-pink-500 pl-4'>
            <p>⭐⭐⭐⭐⭐</p>
            <div className='flex'>
              <img src="/Icones/message-circle (1).svg" alt="" />
              <p className='text-gray-500'>Joana</p>
            </div>
            <p className='text-gray-400'>Adorei o buquê, chegou fresco e lindo!</p>
            
        </div>
    </div>
    </>
    
  )
}

export default Carousel