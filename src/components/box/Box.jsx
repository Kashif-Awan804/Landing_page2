import React from 'react'
import frame from '../../assets/mobile.png'
import bgImage1 from '../../assets/renam1.jpeg'
import bgImage2 from '../../assets/rename2.jpeg'


const Box = () => {
  return (
    <div>
        <div className='bg-orange-500 rounded-3xl h-[600px] m-10 relative overflow-hidden'>
           {/*Right*/}
           <div className='m-10 flex flex-col gap-3 pt-10'>
              <h1 className='font-bold text-5xl text-white w-100'>Be The Reason Someone Smiles Today!</h1>     
              <p className='w-170 text-white'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Provident atque ad a, perferendis magnam quasi, sunt pariatur corporis voluptates suscipi</p>
              <div>
              <button className='bg-white text-orange-500 rounded-2xl p-[15px]'>Get started</button>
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