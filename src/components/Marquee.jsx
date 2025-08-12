import React from 'react'
import { motion } from "motion/react"
function Marquee() {
  return (
    <div data-scroll data-scroll-speed='0' className='w-full py-20 mb-0 rounded-tl-3xl rounded-tr-3xl bg-[#004D43]'>
      <div className='text border-t-2 border-b-2 border-zinc-300 flex overflow-hidden whitespace-nowrap'>
        <motion.div initial={{ x: "0%" }} animate={{ x: '-100%' }} transition={{ ease: 'linear', repeat: Infinity, duration: 10 }} className='flex'>
          <h1 className="text-[22vw] leading-none tracking-tighter font-bold uppercase pb-4 pr-20">We are ochi</h1>
          <h1 className="text-[22vw] leading-none tracking-tighter font-bebas font-bold uppercase m-0 p-0 pr-20">We are ochi</h1>
        </motion.div>
      </div>
    </div>
  )
}
export default Marquee