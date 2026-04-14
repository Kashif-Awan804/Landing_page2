import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faFire, faFileWord, faCamera, faMessage, faLock, faSuitcase } from '@fortawesome/free-solid-svg-icons'

const Features = () => {
  return (
    <div className='flex mt-20 sm:justify-center justify-center items-center text-center flex-col sm:items-center'>
        <h1 className='font-bold text-3xl'>Features That You Keep You Hooked!</h1>
        <p>Meet Chat, Share-Anytime Anywhere</p>
        <div className='flex flex-col justify-center items-center text-center p-10 w-[100%] m-10'>
            <div className='sm:flex gap-10'>
            <div className='bg-[#f2f2f2] p-10 rounded-3xl shadow-xl mb-2'>
                <FontAwesomeIcon icon={faFire} className='text-orange-500 text-2xl m-0' />
                <h1 className='font-bold'>Seamless connection</h1>
                <p>Stay in touch with friends family and like minded people with just a tap</p>
            </div>
            <div className='bg-[#f2f2f2] p-10 rounded-3xl shadow-xl mb-2'>
                <FontAwesomeIcon icon={faCamera} className='text-orange-500 text-2xl m-0' />
                <h1 className='font-bold'>Share Your Story</h1>
                <p>Upload photos , videos and update to let the world know whats happening in your life</p>
            </div>
            <div className='bg-[#f2f2f2] p-10 rounded-3xl shadow-xl mb-2'>
                <FontAwesomeIcon icon={faMessage} className='text-orange-500 text-2xl m-0' />
                <h1 className='font-bold'>Real Time Chat</h1>
                <p>Where its a DM or a group conversation, connect instantly with smooth, lightining-fast messaging</p>
            </div>
            </div>
            <div className='sm:flex sm:gap-10 gap-10 mt-10'>
            <div className='bg-[#f2f2f2] p-10 rounded-3xl shadow-xl mb-2'>
                <FontAwesomeIcon icon={faLock} className='text-orange-500 text-2xl m-0' />
                <h1 className='font-bold'>Privacy First</h1>
                <p>Your Data Your Control. We prioritize your privacy with world-class security</p>
            </div>
            <div className='bg-[#f2f2f2] p-10 rounded-3xl shadow-xl mb-2'>
                <FontAwesomeIcon icon={faFileWord} className='text-orange-500 text-2xl m-0' />
                <h1 className='font-bold'>Discover connection</h1>
                <p>Find Trending Content Join communities, and follow pages that match your interests.
                </p>
            </div>
            <div className='bg-[#f2f2f2] p-10 rounded-3xl shadow-xl mb-2'>
                <FontAwesomeIcon icon={faSuitcase} className='text-orange-500 text-2xl m-0' />
                <h1 className='font-bold'>Grow Your Bussiness</h1>
                <p>
                    Use our platform to market your brand, connect with customers and build meaningfull relationships.
                </p>
            </div>
            </div>
        </div>
    </div>
  )
}

export default Features