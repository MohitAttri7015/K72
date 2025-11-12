import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/all'
import { useGSAP } from '@gsap/react'


gsap.registerPlugin(ScrollTrigger);


export const AgenceHero = () => {

    const imgDivRef = useRef(null);
    const imgRef = useRef(null);

    const imgArr = [
        "https://k72.ca/images/teamMembers/Carl_480x640.jpg?w=480&h=640&fit=crop&s=f0a84706bc91a6f505e8ad35f520f0b7",
        "https://k72.ca/images/teamMembers/joel_640X960_3.jpg?w=640&h=960&s=7fcd2cb26f9ffb7cb96fda9c5e707496",
        "https://k72.ca/images/teamMembers/PLP2_640x960.jpg?w=640&h=960&s=277b83adbf80a1c60a1c7ee72dfdf5cf",
        "https://k72.ca/images/teamMembers/Olivier_480x640.jpg?w=480&h=640&fit=crop&s=c13569c0753117d04f1a93cf7b446d64",
        "https://k72.ca/images/teamMembers/Lawrence_480x640.jpg?w=480&h=640&fit=crop&s=0a878205586092164001a9afe0ef4007",
        "https://k72.ca/images/teamMembers/HugoJoseph_480x640.jpg?w=480&h=640&fit=crop&s=f152025b8a59b062d1e7978b5d6544c3",
        "https://k72.ca/images/teamMembers/ChantalG_480x640.jpg?w=480&h=640&fit=crop&s=13093769c4a19cecd291ddcccd898991",
        "https://k72.ca/images/teamMembers/SophieA_480x640.jpg?w=480&h=640&fit=crop&s=fcb556060c29623e706dfbc4eeca87ac"
    ]

    useGSAP(() => {
        gsap.to(imgDivRef.current, {
            scrollTrigger: {
                trigger: imgDivRef.current,
                start: "top 22%",
                end: "top -100%",
                pin: true,
                pinSpacing: true,
                pinReparent: true,
                anticipatePin: 1,
                invalidateOnRefresh: true,
                scrub: 1,
                onUpdate: (self) => {
                    const index = Math.floor(self.progress * (imgArr.length - 1));
                    imgRef.current.src = imgArr[index];
                }
            }
        })
    });


    return (
        <div className='section1 py-1 relative'>
            <div ref={imgDivRef} className='absolute w-55 h-75 top-40 left-120  overflow-hidden rounded-[20px] z-[-1]'>
                <img ref={imgRef} className='w-full h-full object-cover will-change-transform' src="https://k72.ca/images/teamMembers/Carl_480x640.jpg?w=480&h=640&fit=crop&s=f0a84706bc91a6f505e8ad35f520f0b7" alt="sequence" style={{ transition: "none" }} />
            </div>
            <div className='font-[font2] relative'>
                <div className='mt-[55vh]'>
                    <h1 className='text-[20vw] uppercase leading-[17vw] text-center'>SEVEN7Y <br />
                        TWO</h1>
                </div>
                <div className='pl-[40%] mt-10'>
                    <p className='text-5xl'>&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; We’re inquisitive and open-minded, and we make sure creativity crowds out ego from every corner. A brand is a living thing, with values, a personality and a story. If we ignore that, we can achieve short-term success, but not influence that goes the distance. We bring that perspective to every brand story we help tell.</p>
                </div>
                <div className='mt-40 max-w-[1200px] m-auto'>
                    <div className='flex justify-start text-xl w-full leading-[3.5vh] mb-35 gap-20'>
                        <p className='w-1/2'>Expertise</p>
                        <p className='w-1/2'>Strategy<br />Advertising<br />Branding<br />Design<br />Content</p>
                        <p className='w-1/2 opacity-0'>Expertise</p>
                    </div>
                    <div className='flex justify-start text-xl w-full leading-[3.5vh] gap-20'>
                        <p className='w-1/2'>Our Work_ Born in curiosity, raised by dedication and fed with a steady diet of creativity.</p>
                        <p className='w-1/2'>Our Creative_ Simmering in an environment where talent can come to a full boil. Encouraged to become the best versions of ourselves.</p>
                        <p className='w-1/2'>Our Culture_ We’re open to each other. Period. The team works together to create a space that makes us proud.</p>
                    </div>
                </div>
            </div>
        </div>
    )
}
