import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { useEffect, useRef } from "react";

type LoaderTypes = {
    readonly isLoading: boolean;
    readonly setIsLoading: React.Dispatch<React.SetStateAction<boolean>>;
    readonly isTransitioning: boolean
}

export default function Loader({ isLoading, setIsLoading, isTransitioning } : LoaderTypes) {
    const loaderRef = useRef<HTMLDivElement>(null)

    useGSAP(() => {
        const blocks = gsap.utils.toArray('.background-bloc-loader')

        if (isLoading) {
            gsap.fromTo(blocks, { yPercent: 0 }, {
                yPercent: -100,
                duration: 0.6,
                ease: "power4.inOut",
                stagger: { each: 0.15, from: "end" },
                onComplete: () => setIsLoading(false)
            })
            return
        }

        gsap.to(blocks, {
            yPercent: isTransitioning ? 0 : -100,
            duration: 0.6,
            ease: "power4.inOut",
            stagger: { each: 0.15, from: isTransitioning ? "start" : "end" },
            overwrite: "auto"
        })
    }, { scope: loaderRef, dependencies: [isLoading, isTransitioning] })

    useEffect(() => {
        gsap.to('.background-bloc-loader', {
            yPercent: isTransitioning? 0 : -100,
            stagger: {
                each: 0.15,
                from: isTransitioning? "start" : "end"
            },
            ease: "power4.inOut",
            duration: 1,
        })
    }, [isTransitioning])

    return(
        <div className='fixed w-full h-full overflow-hidden pointer-events-none z-100' ref={loaderRef}>
            <div className="absolute inset-0 bg-neutral-500 background-bloc-loader pointer-events-auto">

            </div>
            <div className="absolute inset-0 bg-neutral-700 background-bloc-loader pointer-events-auto">

            </div>
            <div className="absolute inset-0 bg-neutral-900 background-bloc-loader pointer-events-auto">

            </div>
        </div>
    )
}