import React from 'react'
import frame from '../../assets/mobile.png'
import bgImage1 from '../../assets/renam1.jpeg'
import bgImage2 from '../../assets/rename2.jpeg'


const Box = () => {
  return (
    <div className=''>
        <div className='flex sm:flex-row flex-col bg-orange-500 rounded-3xl h-[400px] m-10 relative overflow-hidden'>
           {/*Right*/}
           <div className='m-10 flex flex-col gap-3 pt-10'>
              <h1 className='font-bold text-5xl text-white w-100'>Join The Fun Downlaod MyBindle Now</h1>     
              <p className='w-170 text-white'>Your Social Network. Your way Downlaod MyBindle Now and Be a Part of Community Thats always evolving</p>
              <div className='flex gap-3'>
                <div>
              <button className='bg-white text-orange-500 rounded-2xl p-[15px]'>App Store</button>
              </div>
              
              <div>
              <button className='bg-white text-orange-500 rounded-2xl p-[15px]'>Google Play</button>
              </div>
              </div>
           </div>
           {/*Left*/}
           <div className=''>
            <div className='absolute flex left-140 top-70 h-150'>
                <img 
                src={frame}
                className='z-10'
                alt='frame'
                />
                <img src={bgImage1}
                className='h-144 absolute rounded-4xl left-4 top-4'
                />

            </div>
             <div className='absolute flex left-214 top-30 h-150'>
                <img 
                src={frame}
                className='z-10'
                alt='frame'
                />
                <img src={bgImage2}
                className='h-144 absolute rounded-4xl left-4 top-4'
                />

            </div>
           </div>
        </div>
    </div>
  )
}

export default Box