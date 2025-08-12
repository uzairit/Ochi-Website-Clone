import React from 'react'

function About() {
    return (
        <div data-scroll data-scroll-speed='0' className='w-full p-20 bg-[#CDEA68] text-black'>
            <h1 className='text-[4vw] leading-[4.5vw] tracking-tight'>Ochi is a strategic presentation agency for forward-thinking businesses that need to raise funds, sell products, explain complex ideas, and hire great people.
            </h1>
            <div className='flex gap-5 w-full border-t-[1px] mt-20 border-[#a1b562]'>
                <div className='w-1/2 mt-3'>
                    <h1 className='text-5xl'>Our approach:</h1>
                    <button className='px-8 py-4 bg-zinc-900 rounded-full
                mt-10 text-white flex items-center gap-10 uppercase'>Read More
                        <div className='w-2 h-2 bg-zinc-100 rounded-full'></div>
                    </button>
                </div>
                <div className='w-1/2 h-[70vh] rounded-3xl bg-[url(https://images.unsplash.com/photo-1609659901102-176a8f275b15?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDd8fHxlbnwwfHx8fHw%3D)] bg-center bg-cover mt-3'></div>
            </div>
        </div>
    )
}

export default About