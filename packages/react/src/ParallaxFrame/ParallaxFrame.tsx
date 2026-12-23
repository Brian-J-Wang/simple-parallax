import "./styles.css"
import { useEffect, useMemo, useRef, type HTMLAttributes, type ReactNode } from "react"
import { clamp0to100 } from "@simple-parallax/lib"
import clsx from "clsx"

export type ParallaxFrameProps = HTMLAttributes<HTMLDivElement> & {
    children: ReactNode
    config?: ParallaxFrameConfig
}

export type ParallaxFrameConfig = {
    viewportPerspective?: "orthographic" | "perspective"
    mouseTracking: "frame" | "document"
    intensity: number,
    focalPoint: number
}

/**
 * Default configuration for ParallaxFrame.
 */
export const DEFAULT_CONFIG: ParallaxFrameConfig = {
    viewportPerspective: "perspective",
    mouseTracking: "frame",
    intensity: 1,
    focalPoint: 0
}

/**
 * ParallaxFrame is a container for parallax layers.
 * @param children - The content to display.
 * @param className - Additional CSS classes to apply to the container.
 * @param rest - Additional HTML attributes to apply to the container.
 */
export const ParallaxFrame: React.FC<ParallaxFrameProps> = ({ children, config = DEFAULT_CONFIG, className, ...rest }) => {
    const configMemo = useMemo(() => config, [config])
    const frameRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        let rafId = 0
        let x = 0
        let y = 0

        frameRef.current?.style.setProperty("--intensity", `${config.intensity}`)
        frameRef.current?.style.setProperty("--focalPoint", `${-config.focalPoint}px`)

        const update = () => {
            rafId = 0

            if (!frameRef.current) {
                return
            }

            frameRef.current?.style.setProperty("--xPercent", `${x}%`)
            frameRef.current?.style.setProperty("--yPercent", `${y}%`)
        }

        const updateMousePos = (event: MouseEvent) => {
            if (config.mouseTracking == "frame") {
                const frame = frameRef.current
                if (!frame) return
                const rect = frame.getBoundingClientRect()
                x = rect.width > 0 ? ((event.clientX - rect.left) / rect.width) * 100 : 0
                y = rect.height > 0 ? ((event.clientY - rect.top) / rect.height) * 100 : 0
            } else {
                x = window.innerWidth > 0 ? (event.clientX / window.innerWidth) * 100 : 0
                y = window.innerHeight > 0 ? (event.clientY / window.innerHeight) * 100 : 0
            }

            x = clamp0to100(x)
            y = clamp0to100(y)

            if (!rafId) rafId = requestAnimationFrame(update)
        }

        document.addEventListener("mousemove", updateMousePos, { passive: true })

        return () => {
            document.removeEventListener("mousemove", updateMousePos)
            if (rafId) cancelAnimationFrame(rafId)
        }
    }, [configMemo])

    return (
        <div ref={frameRef} className={clsx("parallaxFrame", className)} {...rest}>
            <div className="parallaxFrameContent">
                {children}
            </div>
        </div>
    )
}