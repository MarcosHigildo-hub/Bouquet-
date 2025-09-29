import React from 'react'
import Count from '/PartnerImg/Count-img.jpg'
import Count2 from '/PartnerImg/Count-img2.jpg'
const ImageCounter = () => {
  return (
    <div className='flex h-auto max-h-200 pr-98'>
      <img className='h-auto rounded-l-2xl' src={Count} alt="" />
      <img className='h-auto ' src={Count2} alt="" />
    </div>
  )
}

export default ImageCounter
