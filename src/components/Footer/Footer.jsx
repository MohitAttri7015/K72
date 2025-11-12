import { BsFillSuitHeartFill } from "react-icons/bs";

const Footer = () => {
    return (
        <div className='bg-black w-full h-[50vh] text-white'>
            <div className='flex justify-between p-2 flex-col h-full'>
                <div className='flex items-center justify-between'>
                    <div className="flex gap-2">
                        <div className="border-2 border-white rounded-full px-4 text-white cursor-pointer hover:text-[#d3fd50] hover:border-[#d3fd50] leading-none pt-1 text-5xl font-[font2]">FB</div>
                        <div className="border-2 border-white rounded-full px-4 text-white cursor-pointer hover:text-[#d3fd50] hover:border-[#d3fd50] leading-none pt-1 text-5xl font-[font2]">IG</div>
                        <div className="border-2 border-white rounded-full px-4 text-white cursor-pointer hover:text-[#d3fd50] hover:border-[#d3fd50] leading-none pt-1 text-5xl font-[font2]">IN</div>
                        <div className="border-2 border-white rounded-full px-4 text-white cursor-pointer hover:text-[#d3fd50] hover:border-[#d3fd50] leading-none pt-1 text-5xl font-[font2]">BE</div>
                    </div>
                    <div className='flex gap-1 uppercase font-[font2] text-5xl border-2 border-white rounded-full hover:text-[#d3fd50] hover:border-[#d3fd50] cursor-pointer pt-2 px-4 py-1 items-center'>
                        CONTACT <BsFillSuitHeartFill />
                    </div>
                </div>
                <div className="flex gap-4 w-full justify-center">
                    <h4 className="text-white text-l font-[font2] cursor-pointer hover:text-[#d3fd50]">Privacy Policy</h4>
                    <h4 className="text-white text-l font-[font2] cursor-pointer hover:text-[#d3fd50]">Privacy Notice</h4>
                    <h4 className="text-white text-l font-[font2] cursor-pointer hover:text-[#d3fd50]">Ethics Report</h4>
                    <h4 className="text-white text-l font-[font2] cursor-pointer hover:text-[#d3fd50]">Consent Choices</h4>
                </div>
            </div>
        </div>
    )
}

export default Footer