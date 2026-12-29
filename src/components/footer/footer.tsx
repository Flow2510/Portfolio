import { useEffect, useState } from "react"
import HoverTranslate from "../hovertranslate/hovertranslate";
import { useTranslation } from "react-i18next";
import ContactButton from "../contactbutton/contactbutton";
import gsap from "gsap";

type FooterTypes = {
    readonly setContactModalIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
    readonly contactModalIsOpen: boolean;
    readonly navigateWithTransition: (path: string) => void
}

export default function Footer({contactModalIsOpen, setContactModalIsOpen, navigateWithTransition} : FooterTypes){
    const [isHovered, setIsHovered] = useState(false)
    const [linkIsHovered, setLinkIsHovered] = useState(false)
    const { t } = useTranslation();
    
    useEffect(() => {
        const linkItems = gsap.utils.toArray<HTMLDivElement>(".link-item");
        const xPosition = [-1, 1, -1, 1];
        const yPosition = [-1, -1, 1, 1];
    
        linkItems.forEach((item, index) => {
            gsap.to(item, {
                x: linkIsHovered ? xPosition[index] : 0,
                y: linkIsHovered ? yPosition[index] : 0,
                scale: linkIsHovered ? 1.2: 1
            });
        });
    
        gsap.to('.link-item-container', {
            rotateZ: linkIsHovered ? 90 : 0,
            duration: linkIsHovered ? 0.3 : 0
        });
    }, [linkIsHovered])
    
    useEffect(() => {
        gsap.to(".back-to-top-container", {
            xPercent: isHovered? 0 : 110
        })
    }, [isHovered])
    
    useEffect(() => {
        gsap.to(".back-to-top-container", {
            xPercent: isHovered? 0 : 110
        })
    }, [isHovered])

    return(
        <footer className="h-dvh w-full flex items-center justify-center bg-neutral-50 relative contact-container">
            <div className="absolute w-full h-full top-1/2 left-1/2 -translate-1/2 flex items-center max-w-150 justify-center">
                <img
                    src="/images/background.webp"
                    className="h-full w-full object-cover grayscale-100 opacity-30 fade-image invert-100"
                    alt=""
                />
            </div>
            <div className="flex flex-col items-center gap-10 relative">
                <h2 className="flex flex-col items-center">
                    <span className="font-[antonio] text-7xl md:text-8xl lg:text-9xl xl:text-[150px] uppercase tracking-tight font-bold pr-10 md:pr-20 lg:pr-30 xl:pr-50">
                        {t('about.sticky.footer.title.line1')}
                    </span>
                    <span className="font-[italianno] text-8xl md:text-9xl italic -mb-5 lg:text-9xl xl:text-[180px]">
                        {t('about.sticky.footer.title.line2')}
                    </span>
                    <span className="font-[antonio] text-7xl md:text-8xl uppercase tracking-tight font-bold lg:text-9xl xl:text-[150px] pl-10 md:pl-20 lg:pl-30 xl:pl-50">
                        {t('about.sticky.footer.title.line3')}
                    </span>
                </h2>
                <ContactButton
                    setContactModalIsOpen={setContactModalIsOpen}
                    contactModalIsOpen={contactModalIsOpen}
                />
            </div>
            <div className="absolute bottom-0 left-0 w-full p-2.5 md:p-5 flex flex-col gap-2.5">
                <div className="flex justify-between items-end">
                    <div>
                        <button 
                            type="button" 
                            onClick={() => navigateWithTransition('/projects')} 
                            className='flex items-center gap-2.5 cursor-pointer'
                            onMouseEnter={() => setLinkIsHovered(true)}
                            onMouseLeave={() => setLinkIsHovered(false)}
                        >
                            <div className='grid grid-cols-2 h-2.5 w-2.5 gap-0.5 link-item-container'>
                                <div className='w-full h-full bg-neutral-900 link-item'></div>
                                <div className='w-full h-full bg-neutral-900 link-item'></div>
                                <div className='w-full h-full bg-neutral-900 link-item'></div>
                                <div className='w-full h-full bg-neutral-900 link-item'></div>
                            </div>
                            <p className='text-sm'>
                                <HoverTranslate
                                    text={t('about.sticky.footer.projects')}
                                />
                            </p>
                        </button>
                    </div>
                    <div className="relative">
                        <div className='absolute right-0 -top-11 overflow-hidden'>
                            <p
                                className='back-to-top-container overflow-hidden text-nowrap px-2.5 py-1 bg-neutral-950 text-neutral-50 rounded-lg uppercase font-[antonio] font-light'
                            >
                                <span className='inline-block back-to-top-text'>
                                    Back to top
                                 </span>
                            </p>
                         </div>
                        <button 
                            type='button' 
                            onMouseEnter={() => setIsHovered(true)}
                            onMouseLeave={() => setIsHovered(false)}
                            onClick={() => window.scrollTo({top: 0, left: 0, behavior: "smooth"})}
                            className='bg-neutral-900 rounded-full w-12 h-12 flex text-xl items-center justify-center text-neutral-50 cursor-pointer hover:scale-[0.9] duration-300'
                        >
                            <span>
                                ↑
                            </span>
                        </button>
                    </div>
                </div>
            </div>                        
        </footer>
    )
}