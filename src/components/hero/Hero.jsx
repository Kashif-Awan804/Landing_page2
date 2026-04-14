import React from 'react'
import bgImage from '../../assets/bgimage.jpeg'
import frame from '../../assets/mobile.png'
import Card from '../card/Card'
import Card2 from '../card2/Card2'

const Hero = () => {
  return (
    // <div className='container'>
    //    <div className='flex justify-start items-center bg-orange-500 h-auto pt-5 sm:flex-row sm:justify-center sm:items-center'>
    //        <div className='text-white text-5xl font-bold mb-30 pt-10'>
    //             <h1 className='w-130 pl-20 mb-5'>Stay Connected, Stay Social , Stay You</h1>
    //             <p className='font-normal text-[18px] pl-20 pt-2 w-200 mb-5'>
    //                 Lorem ipsum dolor sit amet consectetur, 
    //                 adipisicing elit. Quos soluta minus vitae? Sapiente atque ex assumenda expedita velit officiis perspiciatis nobis? Ab doloremque 
    //                 libero vel veniam asperiores officia quia voluptas?
    //             </p>
    //             <div className='pl-20'>
    //             <button className='text-[10px] font-normal border-none bg-white text-orange-500 cursor-pointer pt-5 pl-8 pr-8 pb-5 rounded-lg'>Get started</button>
    //              </div>
    //        </div>
    //        <div className=''>
    //             <img src={frame} alt='' className='h-150 relative top-20 z-10 sm:flex-col' />
    //             <img src={bgImage} alt='' className='h-145 absolute top-30 rounded-4xl left-[900px] sm:flex-col' />
    //        </div>
    //    </div>
    // </div>
    <>
    <div className='flex flex-col h-[auto] sm:flex-row sm:justify-start justify-center sm:items-center 
    bg-orange-500 p-0 items-center sm:w-full  sm:p-20 sm:m-0 m-0 pl-2 pr-10'>

  {/* LEFT CONTENT */}
  <div className='text-white text-2xl sm:flex-row justify-start
   items-center sm:text-5xl font-bold sm:pl-15 sm:pt-20 pr-0
  text-center sm:text-start sm:p-2 p-8'>
    
    <h1 className='w-full  sm:w-[500px] mb-5'>
      Stay Connected, Stay Social , Stay You
    </h1>

    <p className='font-normal text-sm sm:text-[18px] w-full sm:w-[500px] mb-5'>
      Lorem ipsum dolor sit amet consectetur, adipisicing elit. Aliquam ad neque odit, 
      ipsam necessitatibus nemo quia inventore laborum magni tenetur recusandae
       illum placeat maiores ipsum repellat quam consectetur praesentium. Possimus.
    </p>

    <button className='text-xs sm:text-sm bg-white text-orange-500 px-6 py-3 rounded-lg'>
      Get started
    </button>

  </div>

  {/* RIGHT IMAGE */}
  <div className='relative h-120 top-8 sm:left-35 left-0 mt-10 sm:mt-0 sm:p-0 pr-15'>
    <img src={frame} alt='' className='h-[350px] sm:h-[590px] bottom-3 relative z-10 sm:right-20 sm:left-0 left-16' />
    <img src={bgImage} alt='' className='h-[340px] sm:h-[570px] sm:top-1 absolute bottom-10 top-0 sm:right-4 right-0
    rounded-3xl' />
  </div>
  <span className='absolute sm:top-[120px] sm:left-[650px] right-[200px] z-20  '>
    <Card />
  </span>
   <span className='absolute sm:bottom-[10px] bottom-0  sm:right-[60px] right-[1  0px] z-20  '>
    <Card2 />
  </span>

</div>
    
  </>
  )
}

export default Hero