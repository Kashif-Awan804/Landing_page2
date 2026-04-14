import React from 'react'
import frame from '../../assets/mobile.png'
import bgImage from '../../assets/bgimage.jpeg'
import videoImg from '../../assets/videoImg.png'
import app1 from '../../assets/app2.jpeg'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faUser, faEnvelope, faFire, faCompass, faVideoCamera, faBell, faPerson } from '@fortawesome/free-solid-svg-icons'
import Install from '../Install/Install'


const AboutApp = () => {
  return (
    <>
    <div className='sm:flex sm:flex-row flex-col relative sm:m-10'>
        {/*Right Contenct*/}
        <div className='sm:relative relative p-15 pl-15'>
           <div className='lg:block hidden sm:bg-orange-500 bg-orange-500 rounded-full sm:h-100 h-50 w-50 sm:w-100'>

           </div>
           <div className=' hidden lg:block sm:absolute flex sm:flex-row sm:bottom-1 bottom-30 sm:left-50 left-40 sm:rotate-16 sm:h-[100%] sm:w-[100%] sm:z-20 z-20'>
             <img 
             src={frame}
             className='sm:absolute sm:h-[500px] sm:z-20 z-20 absolute h-70'
             alt='img'
             />
             <img src={bgImage}
             className= ' sm:h-121 sm:absolute sm:left-3 sm:rounded-3xl h-70 absolute left-3 rounded-3xl'
             alt=''
             />
           </div>
            <div className='z-10 lg:block hidden absolute flex bottom-10 left-10 rotate-[-16deg] h-[100%] w-[100%]'>
             <img 
             src={frame}
             className='absolute h-98 z-10'
             alt='img'
             />
             <img src={bgImage}
             className= ' h-96 absolute left-3 rounded-3xl'
             alt=''
             />
           </div>
        </div>
        {/*Left Side*/}
        <div className=' sm:h-[auto] h-[100%] sm:w-[50%] border-solid sm:ml-50 flex flex-col sm:gap-10 sm:justify-start justify-center sm:items-start items-center sm:text-start text-center '>
          <h1 className='font-bold sm:text-3xl text-2xl mb-2'>Where Every Clicks Sparks a Connection!</h1>
          <p>A small act of kindness today can create a 
            lifetime of impact for some one in need. give from the heart and change a life
            </p>
            <div className='bg-[#f2f2f2] w-[100%] shadow-2xl rounded-2xl p-10 flex flex-col'>
              <span className='w-[100%] flex items-center gap-2'>
              <FontAwesomeIcon icon={faVideoCamera} className='color-orange'/>
               <h1 className='font-bold text-2xl'>Short Videos and Reels</h1>
              </span>
             
              <p>Share Engaging bit size, content that keeps everyone entertained</p>

            </div>
            <div className='bg-[#f2f2f2] w-[100%] shadow-2xl rounded-2xl p-10 flex flex-col'>
              <span className='w-[100%] flex items-center gap-2'>
              <FontAwesomeIcon icon={faBell} className='text-orange'/>
               <h1 className='font-bold text-2xl'>Smart Notifications</h1>
              </span>
             
              <p>Story Updated on What matters without the noice</p>

            </div>
            <div className='bg-[#f2f2f2] w-[100%] shadow-2xl rounded-2xl p-10 flex flex-col'>
              <span className='w-[100%] flex items-center gap-2'>
              <FontAwesomeIcon icon={faPerson} className='text-orange'/>
               <h1 className='font-bold text-2xl'>Interestes-Based Community</h1>
              </span>
             
              <p>Join Group and Discusions that match your positions</p>

            </div>
        </div>
        
    </div>
    <div>
      <Install />
    </div>
    </>
  )
}

export default AboutApp