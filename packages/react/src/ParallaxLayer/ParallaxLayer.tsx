import type { HTMLAttributes, ReactNode } from "react"

export type ParallaxLayerProps = HTMLAttributes<HTMLDivElement> & {
    children: ReactNode
    zIndex: number
}

export const ParallaxLayer: React.FC<ParallaxLayerProps> = ({ children, zIndex, ...rest }) => {
    return <div className="parallax-layer" style={{ zIndex: zIndex }} {...rest}>
        {children}
    </div>
}