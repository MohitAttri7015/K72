import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap';
import { useLocation } from 'react-router-dom';

const Loader = (props) => {

    const BigStareWrapper = useRef(null);
    const pageRef = useRef(null);

    const currentPath = useLocation().pathname

    useGSAP(() => {
        gsap.to('.loading-stare', {
            y: 30,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            stagger: {
                amount: -0.5,
            },
        });
    }, []);


    useGSAP(() => {
        const tl = gsap.timeline();

        tl.to(BigStareWrapper.current, {
            display: 'block',
        })
        tl.from('.big-stare', {
            height: 0,
            ease: "sine.inOut",
            stagger: {
                amount: -0.5,
            },
        })
        tl.to('.big-stare', {
            y: "100%",
            ease: "sine.inOut",
            stagger: {
                amount: 0.5,
            },
        })
        tl.to(BigStareWrapper.current, {
            display: 'none',
        })
        tl.to('.big-stare', {
            y: "0%"
        })



        gsap.from(pageRef.current, {
            opacity: 0,
            delay: 1.7,
            scale: 1.2
        })
    }, [currentPath]);


    return (
        <div className='w-full h-screen'>
            <div className='h-screen w-full fixed top-0 z-10' ref={BigStareWrapper}>
                <div className='h-full w-full flex' >
                    <div className='big-stare w-1/5 bg-black h-full'>
                        <svg xmlns="http://www.w3.org/2000/svg" className='m-2' width="103" height="44" viewBox="0 0 103 44">
                            <path fillRule="evenodd" fill='white' d="M35.1441047,8.4486911 L58.6905011,8.4486911 L58.6905011,-1.3094819e-14 L35.1441047,-1.3094819e-14 L35.1441047,8.4486911 Z M20.0019577,0.000230366492 L8.83414254,25.3433089 L18.4876971,25.3433089 L29.5733875,0.000230366492 L20.0019577,0.000230366492 Z M72.5255345,0.000691099476 L72.5255345,8.44846073 L94.3991559,8.44846073 L94.3991559,16.8932356 L72.5275991,16.8932356 L72.5275991,19.5237906 L72.5255345,19.5237906 L72.5255345,43.9274346 L102.80937,43.9274346 L102.80937,35.4798953 L80.9357483,35.4798953 L80.9357483,25.3437696 L94.3996147,25.3428482 L94.3996147,16.8953089 L102.80937,16.8953089 L102.80937,0.000691099476 L72.5255345,0.000691099476 Z M-1.30398043e-14,43.9278953 L8.78642762,43.9278953 L8.78642762,0.0057591623 L-1.30398043e-14,0.0057591623 L-1.30398043e-14,43.9278953 Z M58.6849955,8.4486911 L43.1186904,43.9274346 L52.3166592,43.9274346 L67.9877996,8.4486911 L58.6849955,8.4486911 Z M18.4688864,25.3437696 L26.7045278,43.9278953 L36.2761871,43.9278953 L28.1676325,25.3375497 L18.4688864,25.3437696 Z"></path>
                        </svg>
                    </div>
                    <div className='big-stare w-1/5 bg-black h-full'></div>
                    <div className='big-stare w-1/5 bg-black h-full'></div>
                    <div className='big-stare w-1/5 bg-black h-full'></div>
                    <div className='big-stare w-1/5 bg-black h-full'></div>
                    <div className='big-stare w-1/5 bg-black h-full'>
                        <div className='big-stare overflow-hidden absolute h-[40px] w-[70px] flex bottom-0 right-0 m-3'>
                            <div className='loading-stare h-full w-1/5 bg-white'></div>
                            <div className='loading-stare h-full w-1/5 bg-white'></div>
                            <div className='loading-stare h-full w-1/5 bg-white'></div>
                            <div className='loading-stare h-full w-1/5 bg-white'></div>
                            <div className='loading-stare h-full w-1/5 bg-white'></div>
                            <div className='loading-stare h-full w-1/5 bg-white'></div>
                        </div>
                    </div>
                </div>
            </div>
            <div ref={pageRef}>
                {props.children}
            </div>
        </div>
    )
}

export default Loader