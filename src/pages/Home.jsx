import React from 'react'
import Video from '../components/Home/Video'
import HeroTopText from '../components/Home/HeroTopText'
import HeroBottomText from '../components/Home/HeroBottomText'


const Home = () => {
  return (
    <>
      <div className='w-screen h-screen fixed'>
        <Video />
      </div>
      <div className='w-screen h-screen relative flex flex-col justify-between'>
         <HeroTopText />
         <HeroBottomText />
      </div>
    </>
  )
}

export default Home