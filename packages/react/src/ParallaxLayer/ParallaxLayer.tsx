import type { HTMLAttributes } from "react"
import "./styles.css"

export type ParallaxLayerProps = HTMLAttributes<HTMLDivElement> & {
    zIndex: number
    isFocalPoint?: boolean
}

/**
 * ParallaxLayer is a layer that will move based on the mouse position. This component should be a child of ParallaxFrame.
 * By default, the layer will center itself horizontally and vertically within the ParallaxFrame. 
 * Adjust size, position, and perspective through styling and the usage of additional props.
 * @param children - The content to display.
 * @param zIndex - The z-index of the layer.
 * @param rest - Additional HTML attributes to apply to the container.
 */
export const ParallaxLayer: React.FC<ParallaxLayerProps> = ({ children, zIndex, isFocalPoint = false, style, ...rest }) => {
    return <div className="parallaxLayer" style={{ ...style, "--zIndex": `${zIndex}px` } as React.CSSProperties} {...rest}>
        {children}
    </div>
}