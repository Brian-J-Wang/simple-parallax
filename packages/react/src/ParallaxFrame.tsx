import { HTMLAttributes, ReactNode } from "react"

export type ParallaxFrameProps = HTMLAttributes<HTMLDivElement> & {
    children: ReactNode
}

export const ParallaxFrame: React.FC<ParallaxFrameProps> = ({ children, ...rest }) => {
    return <div className="parallax-frame" {...rest}>
        {children}
    </div>
}