import React from 'react'
import Navbar from './components/navbar'
import LandingPage from './components/landingPage'
import Marquee from './components/Marquee'
import About from './components/About'
import Eyes from './components/Eyes'
import Featured from './components/Featured'
import Cards from './components/Cards'
import Footer from './components/Footer'
import LocomotiveScroll from 'locomotive-scroll';

function App() {
  const locomotiveScroll = new LocomotiveScroll();

  return (
    <div className='data-scroll-container w-full min-h-[100vh] text-white bg-zinc-900 overflow-hidden'> 
      <Navbar />
      <LandingPage />
      <Marquee />
      <About /> 
      <Eyes />
      <Featured />
      <Cards />
      <Footer />
    </div> 
  )
}

export default App