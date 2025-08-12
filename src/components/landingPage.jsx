import React from 'react'
import { FaArrowUpLong } from "react-icons/fa6";
import { motion } from "motion/react"

function LandingPage() {
  return (
    <div data-scroll data-scroll-speed='1' data-scroll-position="fixed" className='w-full h-screen bg-zinc-900 pt-1 m-0'>
      <div className='textStructure mt-52 px-20'>
        {["We Create", "Eye-Opening", "Presentation"].map((item, index) => (
          <div key={index} className="mask">
            <div className='w-fit flex items-center gap-[1vw] overflow-hidden py-[1vw] px-[0.5vw]'>
              {index === 1 && (<motion.div
                initial={{ width: 0 }} animate={{ width: "8vw" }} transition={{ ease: [0.76, 0, 0.24, 1], duration: 1 }} className='w-[8vw] bg-[url(https://ochi.design/wp-content/uploads/2022/04/content-image01.jpg)] bg-cover mt-[0.7vw] ml-[0.5vw] h-[5vw] rounded-md'>
              </motion.div>)}
              <h1 className="uppercase text-[7vw]
                leading-[.65] tracking-tighter font-bebas font-bold">{item}</h1>
            </div>
          </div>
        ))
        }
      </div>
      <div className="border-t-[1px] border-zinc-700 mt-20 flex justify-between items-center px-20">
        {["For public and private companies", "From the first pitch to IPO"].map((item, index) => (
          <p key={index} className='text-md font-light tracking-tight leading-none'>{item}</p>
        ))
        }
        <div className='start flex items-center'>
          <div className='px-5 border-[1px] rounded-full border-zinc-400 font-light text-md capitalize'>Start the project
          </div>
          <div className='w-10 h-10 flex items-center justify-center border-[1px] rounded-full border-zinc-400'>
            <span className='rotate-[45deg]'>
              <FaArrowUpLong />
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default LandingPage