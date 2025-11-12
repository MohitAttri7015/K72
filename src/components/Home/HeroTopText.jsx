import React from 'react'
import Video from './Video'
import '../../index.css'

const HeroTopText = () => {
  return (
    <>
      <div className='font-[font1] text-white text-center pt-3'>
        <div className='text-[9.5vw] uppercase leading-[8.5vw] flex items-center justify-center'>The spark for</div>
        <div className='text-[9.5vw] uppercase leading-[8.5vw] flex items-center justify-center gap-2'>All <div className='h-[7vw] w-[15vw] rounded-full overflow-hidden'><Video /></div> Things</div>
        <div className='text-[9.5vw] uppercase leading-[8.5vw] flex items-center justify-center the-circle-an relative'>creative
          <svg
            viewBox="0 0 479.45 88.1"
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1/2"
          >
            <ellipse
              cx="239.725"
              cy="44.05"
              rx="237.725"
              ry="42.05"
              fill="none"
              stroke="#D3FD50"
              strokeWidth="1"
              className="glow-ellipse"
            />
          </svg>
      </div>
    </div >
    </>
  )
}

export default HeroTopText