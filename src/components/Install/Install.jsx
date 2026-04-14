import React from 'react'

const Install = () => {
  return (
    <div className='flex sm:flex-col flex-col gap-20'>
        <div className='flex sm:flex-col flex-col items-center justify-center gap-10'>
           <h1 className='font-bold text-[40px]'>How to Install Our App</h1>
           <p className=''>Getting Started is Quick and easy ! follow these simple steps to install and start using MyBindle app</p>
           <div className='sm:hidden hidden flex'>
              <span className='flex items-center text-red-800 font-bold text-3xl'>
                01
                <div className='bg-black w-[400px] h-[2px]'></div>
             </span>
              <span className='flex items-center font-bold text-3xl'>
                02
                <div className='bg-black w-[400px] h-[2px]'></div>
             </span>
              <span className='flex items-center font-bold text-3xl'>
                03
             </span>
           </div>
        </div>
        <div className='flex sm:flex-row flex-col gap-20 items-center justify-center'>
            <div className='flex flex-col items-center justify-center bg-[#f2f2f2] shadow-xl p-10 rounded-3xl'>
               <h1 className='font-bold text-2xl'>
                Downlaod
               </h1>
               <p>
                Open Play Stor or App Store
               </p>
            </div>
            <div className='flex flex-col items-center justify-center bg-[#f2f2f2] shadow-xl p-10 rounded-3xl'>
                <h1 className='font-bold text-2xl'>
                  Install App
               </h1>
                 <p>
                  The App will install automatically
               </p>
            </div>
            <div className='flex flex-col items-center justify-center bg-[#f2f2f2] shadow-xl p-10 rounded-3xl'>
                <h1 className='font-bold text-2xl'>
                  Ready to use
               </h1>
                 <p>
                  Signup or login in to start exploring
               </p>
            </div>
        </div>
    </div>
  )
}

export default Install