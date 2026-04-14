import React from 'react'
import Hero from '../../components/hero/Hero'
import Features from '../../components/features/Features'
import AboutApp from '../../components/aboutApp/AboutApp'
import Box from '../../components/box/Box'
import Testimonials from '../../components/testimonials/Testimonials'
import FooterBox from '../../components/box2/FoonterBox'


const Home = () => {
  return (
    <div className=''>
        <Hero />
        <Features />
        <AboutApp />
        <Box />
        <Testimonials />
        <FooterBox />
    </div>
  )
}

export default Home