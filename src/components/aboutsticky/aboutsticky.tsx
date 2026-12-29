import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { SplitText } from "gsap/SplitText"
import { useEffect, useRef } from "react"
import data from '../../data/projects.json'
import Lenis from "lenis"

gsap.registerPlugin(ScrollTrigger, SplitText)

type AboutStickyProps = {
    readonly isDesktop: boolean;
}

export default function AnimatedCta({ isDesktop } : AboutStickyProps){
    const sectionRef = useRef<HTMLElement>(null)
    const containerRef = useRef<HTMLDivElement>(null)
    const imagesContainerRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const lenis = new Lenis()
        lenis.on("scroll", ScrollTrigger.update)
        const raf = (time: number) => lenis.raf(time * 1000)
        gsap.ticker.add(raf)
        gsap.ticker.lagSmoothing(0)

        return () => {
            gsap.ticker.remove(raf)
            lenis.destroy()
        }
    }, [])

    useGSAP(() => {
        if (!sectionRef.current || !containerRef.current || !imagesContainerRef.current) return

        const images = gsap.utils.toArray<HTMLDivElement>(".image")

        gsap.set('.sticky-container', {
            scaleX: 0.75
        })

        gsap.set(images, {
            clipPath: "inset(50% 50% 50% 50%)"
        })

        const paragraph = SplitText.create(".paragraph", {
            type: "lines",
            mask: "lines"
        })

        gsap.set(paragraph.lines, {
            yPercent: 100
        })

        gsap.set(imagesContainerRef.current, {
            y: "100dvh",
        })

        const reveal = () => {
            images.forEach((image) => {
                const { top, height } = image.getBoundingClientRect()
                const ligne = window.innerHeight * 0.9

                const progress = gsap.utils.clamp(0, 1, (ligne - top) / height)

                image.style.clipPath = `inset(${50 * (1 - progress)}%)`
            })
        }
        
        const tl = gsap.timeline({
            onUpdate: reveal,
            scrollTrigger:{
                trigger: sectionRef.current,
                start: "top bottom",
                end: "bottom top",
                scrub: true
            }
        })

        tl.to('.sticky-container', {
            scaleX: 1
        })

        tl.to(imagesContainerRef.current, {
            y: -imagesContainerRef.current.scrollHeight,
            duration: isDesktop? 5 : 2,
            ease: "none"
        })

        tl.to(paragraph.lines, {
            yPercent: 0,
            stagger: 0.05
        }, isDesktop ? "<25%" : "<75%")

        tl.to(paragraph.lines, {
            yPercent: -100,
            stagger: 0.05
        }, isDesktop ? "-=1" : "+=1")

        tl.to('.sticky-container', {
            scaleX: 0.5
        })
    }, { scope: sectionRef, dependencies: [isDesktop] })

    return(
        <div className="">            
            <section className="relative w-full h-[500dvh] text-neutral-50" ref={sectionRef}>
                <div className="sticky top-0 left-0 h-dvh w-full bg-neutral-900 overflow-hidden lg:flex sticky-container">
                    <div className="absolute w-full h-full top-1/2 left-1/2 -translate-1/2 flex items-center max-w-150 justify-center">
                        <img
                            src="/images/background.webp"
                            className="h-full w-full object-cover grayscale-100 opacity-30 fade-image"
                            alt=""
                        />
                    </div>
                    <div className="w-full h-full p-10 flex flex-col gap-5 justify-center lg:flex-1 text-center lg:text-left lg:items-left" ref={containerRef}>
                        <div className="max-w-125 lg:max-w-[80%]">
                            <p className="paragraph leading-[170%]">
                                Mon approche repose sur un équilibre entre qualité technique, attention visuelle et fluidité des interactions.
                            </p>
                            <p className="paragraph leading-[170%]">
                                J'aime explorer de nouvelles solutions pour concevoir des interfaces performantes, accessibles et agréables à utiliser.
                            </p>
                        </div>
                        <div className="flex flex-col gap-2.5">
                            <div className="flex flex-col items-center lg:items-start">
                                <h3 className="font-semibold uppercase overflow-hidden">
                                    <span className="paragraph inline-block">
                                        FRONT-END
                                    </span>
                                </h3>
                                <p className="text-sm  text-[#999999] leading-[180%] paragraph">
                                    React · TypeScript · Tailwind CSS
                                </p>
                            </div>
                            <div className="flex flex-col items-center lg:items-start">
                                <h3 className="font-semibold uppercase overflow-hidden">
                                    <span className="paragraph inline-block">
                                        BACK-END
                                    </span>
                                </h3>
                                <p className="text-sm  text-[#999999] leading-[180%] paragraph">
                                    Node.js · Express · Supabase
                                </p>
                            </div>
                            <div className="flex flex-col items-center lg:items-start">
                                <h3 className="font-semibold uppercase overflow-hidden">
                                    <span className="paragraph inline-block">
                                        DESIGN & INTERACTIONS
                                    </span>
                                </h3>
                                <p className="text-sm  text-[#999999] leading-[180%] paragraph">
                                    GSAP · Motion · UI/UX Design
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="absolute top-0 left-0 flex justify-center w-full lg:flex-1 lg:flex lg:justify-center lg:relative" ref={imagesContainerRef}>
                        <div className="flex flex-col gap-10">
                            {data.map((item) => (
                                <div className="h-35 w-55 lg:h-60 lg:w-75 xl:w-100 image" key={item.id}>
                                    <img src={item.images.mockup[0]} className="h-full w-full object-cover" alt="" />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}