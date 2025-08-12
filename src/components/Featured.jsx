import { motion, useAnimate } from 'motion/react'
import React from 'react'
import FeaturedCard from './FeaturedCard';

function Featured() {
  return (
    <div className='w-full py-20'>
      <div className='w-full px-20 border-b-[1px] border-zinc-700 pb-20'>
        <h1 className='text-8xl tracking-tight'>Featured Project</h1>
      </div>
      <div className="flex gap-10 px-20 mt-10">
      <FeaturedCard imageSrc="https://images.unsplash.com/photo-1614947746254-4fd8c6cb1a7f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NzZ8fHByb2plY3R8ZW58MHx8MHx8fDA%3D"/>
      <FeaturedCard imageSrc="https://images.unsplash.com/photo-1557747788-12523d6bc37f?w=700&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDYzfHx8ZW58MHx8fHx8"/>
    </div >
    </div >
  )
}

export default Featured