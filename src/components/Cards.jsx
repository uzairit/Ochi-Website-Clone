import React from 'react'

function Cards() {
  return (
    <div className='w-full h-screen flex items-center px-32 gap-5 bg-zinc-900'>
        <div className="cardContainer w-1/2 h-[50vh]">
        <div className='card w-full h-full rounded-xl bg-[#004D43] flex items-center justify-center relative'>
            <img className='w-32' src="https://ochi.design/wp-content/uploads/2022/04/logo001.svg" alt="" />
            <button className='absolute left-10 bottom-10 px-5 py-1 rounded-full border-2'>&copy; 2019-2022</button>
        </div>
        </div>
        <div className="cardContainer w-1/2 h-[50vh] flex gap-5">
        <div className='card w-full h-full rounded-xl bg-[#192826] relative  flex items-center justify-center'>
            <img className='w-32' src="https://ochi.design/wp-content/uploads/2022/04/logo001.svg" alt="" />
            <button className='absolute left-10 bottom-10 px-5 py-1 rounded-full border-2'>RAITING 5.0 </button>
        </div>
        <div className='card w-full h-full rounded-xl bg-[#192826] relative flex items-center justify-center'>
            <img className='w-32' src="https://ochi.design/wp-content/uploads/2022/04/logo001.svg" alt="" />
            <button className='absolute left-10 bottom-10 px-5 py-1 rounded-full border-2'>&copy; 2019-2022</button>
        </div>
        </div>
    </div>
  )
}

export default Cards