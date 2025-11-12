import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useGSAP } from "@gsap/react";
import { RxCross1 } from "react-icons/rx";
import gsap from 'gsap';
import { useLocation } from 'react-router-dom';




export function openAn() {
    gsap.set('.NavStareWrapper', { display: 'block', opacity: 1 });

    const tl = gsap.timeline({ defaults: { ease: "sine.inOut" } });



    tl.fromTo(
        '.nav-stare',
        { height: 0 },
        {
            height: '100%',
            duration: 0.3,
            stagger: { amount: -0.5 },
        }
    );

    tl.to(
        '.closeNav',
        {
            x: 0,
            opacity: 1,
            duration: 0.5,
        },
        ">-0.2"
    );

    tl.to(
        '.navBottom',
        {
            y: 0,
            opacity: 1,
            duration: 0.5,
        },
        ">-0.2"
    );

    tl.to(
        '.navLink',
        {
            scale: 1,
            duration: 0.6,
            stagger: { amount: 0.3 },
        },
        ">-0.1"
    );

}



const FullScreenNav = () => {

    const NavStareWrapper = useRef(null);
    const currentPath = useLocation().pathname


    const closeAn = () => {
        gsap.to('.nav-stare', {
            height: 0,
            ease: "sine.inOut",
            duration: 0.3,
            stagger: {
                amount: -0.5,
            },
            onComplete: () => {
                {
                    gsap.to(NavStareWrapper.current, {
                        display: 'none',
                    })
                }
            }
        })

        gsap.to('.closeNav', {
            x: 50,
            opacity: 0,
            duration: 0.5,
            ease: "sine.inOut",
        })

        gsap.to('.navBottom', {
            y: 50,
            opacity: 0,
            duration: 0.5,
            ease: "sine.inOut"
        })

        gsap.to('.navLink', {
            scale: 0,
            ease: "sine.inOut",
            stagger: {
                amount: 0.2,
            }
        })
    };

    useEffect(() => {
        // Set the initial closed state instantly
        gsap.set('.nav-stare', { height: 0 });
        gsap.set('.closeNav', { x: 50, opacity: 0 });
        gsap.set('.navBottom', { y: 50, opacity: 0 });
        gsap.set('.navLink', { scale: 0 });
        gsap.set('.NavStareWrapper', { display: 'none' });
    }, [currentPath]);


    return (
        <div className='w-full h-screen fixed top-0 z-10 NavStareWrapper' ref={NavStareWrapper}>
            <div className='h-full w-full flex' >
                <div className='nav-stare w-1/5 bg-black h-full'>
                    <Link to="/">
                        <svg xmlns="http://www.w3.org/2000/svg" className='m-2' width="103" height="44" viewBox="0 0 103 44">
                            <path fillRule="evenodd" fill='white' d="M35.1441047,8.4486911 L58.6905011,8.4486911 L58.6905011,-1.3094819e-14 L35.1441047,-1.3094819e-14 L35.1441047,8.4486911 Z M20.0019577,0.000230366492 L8.83414254,25.3433089 L18.4876971,25.3433089 L29.5733875,0.000230366492 L20.0019577,0.000230366492 Z M72.5255345,0.000691099476 L72.5255345,8.44846073 L94.3991559,8.44846073 L94.3991559,16.8932356 L72.5275991,16.8932356 L72.5275991,19.5237906 L72.5255345,19.5237906 L72.5255345,43.9274346 L102.80937,43.9274346 L102.80937,35.4798953 L80.9357483,35.4798953 L80.9357483,25.3437696 L94.3996147,25.3428482 L94.3996147,16.8953089 L102.80937,16.8953089 L102.80937,0.000691099476 L72.5255345,0.000691099476 Z M-1.30398043e-14,43.9278953 L8.78642762,43.9278953 L8.78642762,0.0057591623 L-1.30398043e-14,0.0057591623 L-1.30398043e-14,43.9278953 Z M58.6849955,8.4486911 L43.1186904,43.9274346 L52.3166592,43.9274346 L67.9877996,8.4486911 L58.6849955,8.4486911 Z M18.4688864,25.3437696 L26.7045278,43.9278953 L36.2761871,43.9278953 L28.1676325,25.3375497 L18.4688864,25.3437696 Z"></path>
                        </svg>
                    </Link>
                </div>
                <div className='nav-stare w-1/5 bg-black h-full'></div>
                <div className='nav-stare w-1/5 bg-black h-full'></div>
                <div className='nav-stare w-1/5 bg-black h-full'></div>
                <div className='nav-stare w-1/5 bg-black h-full'></div>
                <div className='nav-stare w-1/5 bg-black h-full'>
                    <div onClick={closeAn} className='closeNav absolute text-white hover:text-[#d3fd50] flex top-0 right-0 m-3 text-5xl cursor-pointer'>
                        <RxCross1 />
                    </div>
                </div>
            </div>
            <div className="absolute top-1/2 left-1/2 w-full -translate-x-1/2 -translate-y-1/2 ">
                <Link to='/projects'>
                    <div className="navLink relative border-t-1 border-white cursor-pointer flex items-center justify-center overflow-hidden">
                        <h1 className="text-white text-center font-[font2] text-[8vw] leading-[0.8] pt-3">WORK</h1>
                        <div className="moveLink absolute top-0 left-0 w-full h-full bg-[#d3fd50] text-black flex">
                            <div className="flex items-center moveX">
                                <h2 className="whitespace-nowrap  text-center font-[font2] text-[8vw] leading-[0.8] pt-3">SEE EVERYTHING</h2>
                                <img className="rounded-full h-22 object-cover w-60 shrink-0" src="https://k72.ca/images/caseStudies/WIDESCAPE/WS---K72.ca---MenuThumbnail.jpg?w=640&h=290&s=c3eae0b44f029a1f39a666ffa3c2ca99" alt="nav-img" />
                                <h2 className="whitespace-nowrap  text-center font-[font2] text-[8vw] leading-[0.8] pt-3">SEE EVERYTHING</h2>
                                <img className="rounded-full h-22 object-cover w-60 shrink-0" src="https://k72.ca/images/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290.jpg?w=640&h=290&s=ac50a70feaaa2601b3aacad544c6045b" alt="nav-img" />
                            </div>
                            <div className="flex items-center moveX">
                                <h2 className="whitespace-nowrap  text-center font-[font2] text-[8vw] leading-[0.8] pt-3">SEE EVERYTHING</h2>
                                <img className="rounded-full h-22 object-cover w-60 shrink-0" src="https://k72.ca/images/caseStudies/WIDESCAPE/WS---K72.ca---MenuThumbnail.jpg?w=640&h=290&s=c3eae0b44f029a1f39a666ffa3c2ca99" alt="nav-img" />
                                <h2 className="whitespace-nowrap  text-center font-[font2] text-[8vw] leading-[0.8] pt-3">SEE EVERYTHING</h2>
                                <img className="rounded-full h-22 object-cover w-60 shrink-0" src="https://k72.ca/images/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290.jpg?w=640&h=290&s=ac50a70feaaa2601b3aacad544c6045b" alt="nav-img" />
                            </div>
                        </div>
                    </div>
                </Link>
                <Link to='/agence'>
                    <div className="navLink relative border-t-1 border-white cursor-pointer flex items-center justify-center overflow-hidden">
                        <h1 className="text-white text-center font-[font2] text-[8vw] leading-[0.8] pt-3">AGENCY</h1>
                        <div className="moveLink absolute top-0 left-0 w-full h-full bg-[#d3fd50] text-black flex">
                            <div className="flex items-center moveX">
                                <h2 className="whitespace-nowrap  text-center font-[font2] text-[8vw] leading-[0.8] pt-3">KNOW US</h2>
                                <img className="rounded-full h-22 object-cover w-60 shrink-0" src="https://k72.ca/images/teamMembers/MEL_640X290.jpg?w=640&h=290&s=c18878a98fbce289bc80effb56cfbd81" alt="nav-img" />
                                <h2 className="whitespace-nowrap  text-center font-[font2] text-[8vw] leading-[0.8] pt-3">KNOW US</h2>
                                <img className="rounded-full h-22 object-cover w-60 shrink-0" src="https://k72.ca/images/teamMembers/Carl_640X290.jpg?w=640&h=290&s=914a1d30b37d791492458db8753216d2" alt="nav-img" />
                            </div>
                            <div className="flex items-center moveX">
                                <h2 className="whitespace-nowrap  text-center font-[font2] text-[8vw] leading-[0.8] pt-3">KNOW US</h2>
                                <img className="rounded-full h-22 object-cover w-60 shrink-0" src="https://k72.ca/images/teamMembers/MEL_640X290.jpg?w=640&h=290&s=c18878a98fbce289bc80effb56cfbd81" alt="nav-img" />
                                <h2 className="whitespace-nowrap  text-center font-[font2] text-[8vw] leading-[0.8] pt-3">KNOW US</h2>
                                <img className="rounded-full h-22 object-cover w-60 shrink-0" src="https://k72.ca/images/teamMembers/Carl_640X290.jpg?w=640&h=290&s=914a1d30b37d791492458db8753216d2" alt="nav-img" />
                            </div>
                        </div>
                    </div>
                </Link>
                <div className="navLink relative border-t-1 border-white cursor-pointer flex items-center justify-center overflow-hidden">
                    <h1 className="text-white text-center font-[font2] text-[8vw] leading-[0.8] pt-3">CONTACT</h1>
                    <div className="moveLink absolute top-0 left-0 w-full h-full bg-[#d3fd50] text-black flex">
                        <div className="flex items-center moveX">
                            <h2 className="whitespace-nowrap  text-center font-[font2] text-[8vw] leading-[0.8] pt-3">SEND US A FAX</h2>
                            <img className="rounded-full h-22 object-cover w-60 shrink-0" src="https://k72.ca/images/caseStudies/WIDESCAPE/WS---K72.ca---MenuThumbnail.jpg?w=640&h=290&s=c3eae0b44f029a1f39a666ffa3c2ca99" alt="nav-img" />
                            <h2 className="whitespace-nowrap  text-center font-[font2] text-[8vw] leading-[0.8] pt-3">SEND US A FAX</h2>
                            <img className="rounded-full h-22 object-cover w-60 shrink-0" src="https://k72.ca/images/blog/blogImg/50ff59cc0550df5b36543807a58db98c52e01a22274a317eafbfa5266941579b.png?w=640&h=290&s=4f8134f04fe18db7382b99cec63c95f5" alt="nav-img" />
                        </div>
                        <div className="flex items-center moveX">
                            <h2 className="whitespace-nowrap  text-center font-[font2] text-[8vw] leading-[0.8] pt-3">SEND US A FAX</h2>
                            <img className="rounded-full h-22 object-cover w-60 shrink-0" src="https://k72.ca/images/caseStudies/WIDESCAPE/WS---K72.ca---MenuThumbnail.jpg?w=640&h=290&s=c3eae0b44f029a1f39a666ffa3c2ca99" alt="nav-img" />
                            <h2 className="whitespace-nowrap  text-center font-[font2] text-[8vw] leading-[0.8] pt-3">SEND US A FAX</h2>
                            <img className="rounded-full h-22 object-cover w-60 shrink-0" src="https://k72.ca/images/blog/blogImg/50ff59cc0550df5b36543807a58db98c52e01a22274a317eafbfa5266941579b.png?w=640&h=290&s=4f8134f04fe18db7382b99cec63c95f5" alt="nav-img" />
                        </div>
                    </div>
                </div>
                <div className="navLink relative border-y-1 border-white cursor-pointer flex items-center justify-center overflow-hidden">
                    <h1 className="text-white text-center font-[font2] text-[8vw] leading-[0.8] pt-3">BLOG</h1>
                    <div className="moveLink absolute top-0 left-0 w-full h-full bg-[#d3fd50] text-black flex">
                        <div className="flex items-center moveX">
                            <h2 className="whitespace-nowrap  text-center font-[font2] text-[8vw] leading-[0.8] pt-3">READ ARTICLES</h2>
                            <img className="rounded-full h-22 object-cover w-60 shrink-0" src="https://k72.ca/images/blog/blogImg/K72_article_ChatGPT_blogue.jpg?w=640&h=290&s=cec2aa341c22369e36e602c558c49e2a" alt="nav-img" />
                            <h2 className="whitespace-nowrap  text-center font-[font2] text-[8vw] leading-[0.8] pt-3">READ ARTICLES</h2>
                            <img className="rounded-full h-22 object-cover w-60 shrink-0" src="https://k72.ca/uploads/blog/blogImg/ier.com-16107673482102220.gif" alt="nav-img" />
                        </div>
                        <div className="flex items-center moveX">
                            <h2 className="whitespace-nowrap  text-center font-[font2] text-[8vw] leading-[0.8] pt-3">READ ARTICLES</h2>
                            <img className="rounded-full h-22 object-cover w-60 shrink-0" src="https://k72.ca/images/blog/blogImg/K72_article_ChatGPT_blogue.jpg?w=640&h=290&s=cec2aa341c22369e36e602c558c49e2a" alt="nav-img" />
                            <h2 className="whitespace-nowrap  text-center font-[font2] text-[8vw] leading-[0.8] pt-3">READ ARTICLES</h2>
                            <img className="rounded-full h-22 object-cover w-60 shrink-0" src="https://k72.ca/uploads/blog/blogImg/ier.com-16107673482102220.gif" alt="nav-img" />
                        </div>
                    </div>
                </div>

            </div>

            <div className="absolute bottom-0 left-0 w-full flex justify-end p-2">
                <div className="w-full flex justify-between items-center">
                    <div className="flex gap-4 navBottom">
                        <h4 className="text-white text-xs font-[font2] cursor-pointer hover:text-[#d3fd50]">Privacy Policy</h4>
                        <h4 className="text-white text-xs font-[font2] cursor-pointer hover:text-[#d3fd50]">Privacy Notice</h4>
                        <h4 className="text-white text-xs font-[font2] cursor-pointer hover:text-[#d3fd50]">Ethics Report</h4>
                        <h4 className="text-white text-xs font-[font2] cursor-pointer hover:text-[#d3fd50]">Consent Choices</h4>
                    </div>

                    <div className="flex gap-2 navBottom">
                        <div className="border-2 border-white rounded-full px-4 text-white cursor-pointer hover:text-[#d3fd50] hover:border-[#d3fd50] leading-none pt-1 text-3xl font-[font2]">FB</div>
                        <div className="border-2 border-white rounded-full px-4 text-white cursor-pointer hover:text-[#d3fd50] hover:border-[#d3fd50] leading-none pt-1 text-3xl font-[font2]">IG</div>
                        <div className="border-2 border-white rounded-full px-4 text-white cursor-pointer hover:text-[#d3fd50] hover:border-[#d3fd50] leading-none pt-1 text-3xl font-[font2]">IN</div>
                        <div className="border-2 border-white rounded-full px-4 text-white cursor-pointer hover:text-[#d3fd50] hover:border-[#d3fd50] leading-none pt-1 text-3xl font-[font2]">BE</div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default FullScreenNav