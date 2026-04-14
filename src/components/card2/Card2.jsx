import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faUser, faEnvelope, faFire, faCompass } from '@fortawesome/free-solid-svg-icons'

const Card2 = () => {
  return (
    <div className='bg-white sm:rounded-3xl rounded-2xl sm:w-[250px] sm:h-[80px] h-[50px] sm:flex items-center justify-center flex justify-center items-center'>
        <FontAwesomeIcon icon={faCompass} className='text-orange-500 text-2xl m-0' />
        <h1>Discover Connection</h1>
    </div>
  )
}

export default Card2