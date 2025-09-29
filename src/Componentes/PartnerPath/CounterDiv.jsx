import React from 'react'
import MsgCounter from './MsgCounter'
import ImageCounter from './ImageCounter'
const CounterDiv = () => {
  return (
    <div className='Count-div flex max-sm:flex-col max-md:flex-row mx-20 my-0' >

        <div className='w-full h-full' >
        <ImageCounter/>
      </div>
      
      <div className='w-full max-h-200 flex items-center px-40 bg-[#f4f4f4] rounded-r-2xl'>
        <MsgCounter/>
      </div>


      

    </div>
  )
}

export default CounterDiv
