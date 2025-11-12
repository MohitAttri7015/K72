import { Link } from 'react-router-dom'

const HeroBottomText = () => {
  return (
    <div className='font-[font2] flex items-center justify-center gap-5 text-white pb-2'>
      <Link to="/projects" className='text-[6vw] uppercase border-3 border-white px-6 rounded-full leading-none py-1 pt-5 transition-3s hover:text-[#D3FD50] hover:border-[#D3FD50]'>Work</Link>
      <Link to="/agence" className='text-[6vw] uppercase border-3 border-white px-6 rounded-full leading-none py-1 pt-5 transition-3s hover:text-[#D3FD50] hover:border-[#D3FD50]'>Agency</Link>
    </div>
  )
}

export default HeroBottomText