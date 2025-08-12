import { motion , useAnimate , stagger } from 'motion/react';
import React from 'react'

function FeaturedCard({ imageSrc}) {
    const [scope, animate] = useAnimate();
    const handleHoverStart = () => {
        animate("h1 span", { y: '0%'}, { ease: [0.76, 0, 0.24, 1], duration: 0.5 ,delay: stagger(0.05)});
    };
    const handleHoverEnd = () => {
        animate("h1 span", { y: '100%' }, { ease: [0.76, 0, 0.24, 1], duration: 0.5 ,delay: stagger(0.05)});
    };
    return (
        <motion.div ref={scope} onHoverStart={handleHoverStart}
            onHoverEnd={handleHoverEnd} className="cardContainer w-1/2 h-[75vh] relative flex items-center justify-center cursor-pointer">
            <h1 className="p-4 flex gap-1 overflow-hidden absolute z-10 text-8xl leading-none tracking-tighter text-[#CDEA68]">
                {"Ochi".split("").map((item, index) => (<span key={index} className='font-bold uppercase' style={{ display: "inline-block", transform: "translateY(100%)"}}>{item}</span>))}
            </h1>
            <div className='card w-full h-full rounded-xl overflow-hidden'>
                <img className='w-full h-full object-cover opacity-75' src={imageSrc} />
            </div>
        </motion.div>

    )
}

export default FeaturedCard