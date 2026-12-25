import { useEffect, useMemo, useRef, type HTMLAttributes, type ReactNode } from "react"
import { ParallaxController } from "@simple-parallax/lib"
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
    const controllerRef = useRef<ParallaxController | null>(null)

    useEffect(() => {
        if (!frameRef.current) return;

        if (!controllerRef.current) {
            controllerRef.current = new ParallaxController(frameRef.current, configMemo)
        } else {
            controllerRef.current.updateConfig(configMemo)
        }

        const cleanup = controllerRef.current.activate()

        return () => {
            cleanup.deactivate()
        }
    }, [configMemo])

    return (
        <div ref={frameRef} className={clsx("parallaxFrame", className)} {...rest}>
            <div className="parallaxContent">
                {children}
            </div>
        </div>
    )
}