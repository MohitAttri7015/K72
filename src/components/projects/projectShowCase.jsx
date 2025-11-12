import React from 'react'
import '../../index.css'


const projectShowCase = ({ image }) => {



    return (
        <>
            <div className='forProjectWrapper relative w-1/2 h-full cursor-pointer transition-all hover:rounded-[30px] duration-300  overflow-hidden'>
                <img className='w-full h-full object-cover' src={image.img1} alt="project-img" />
                <div className='forProject absolute top-0 left-0 w-full h-full bg-[#44444442] flex items-center justify-center '>
                    <a className="text-white text-5xl uppercase font-[font2] pt-3 leading-none border-2 rounded-full border-white px-2 py-1" href='#'>
                        VIEW PROJECT
                    </a>
                </div>
            </div>
            <div className='forProjectWrapper relative w-1/2 h-full cursor-pointer transition-all hover:rounded-[30px] duration-300  overflow-hidden'>
                <img className='w-full h-full object-cover' src={image.img2} alt="project-img" />
                <div className='forProject absolute top-0 left-0 w-full h-full bg-[#44444442] flex items-center justify-center '>
                    <a className="text-white text-5xl uppercase font-[font2] pt-3 leading-none border-2 rounded-full border-white px-2 py-1" href='#'>
                        VIEW PROJECT
                    </a>
                </div>
            </div>
        </>
    )
}

export default projectShowCase