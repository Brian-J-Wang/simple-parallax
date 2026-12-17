import { useEffect, useState, type HTMLAttributes, type ReactNode } from "react"

export type ParallaxFrameProps = HTMLAttributes<HTMLDivElement> & {
    children: ReactNode
}

export const ParallaxFrame: React.FC<ParallaxFrameProps> = ({ children, ...rest }) => {
    const [mousePos, setMousePos] = useState<{ x: number, y: number }>({ x: 0, y: 0 })

    useEffect(() => {
        const updateMousePos = (event: MouseEvent) => {
            setMousePos({ x: event.clientX, y: event.clientY })
        }
        document.addEventListener("mousemove", updateMousePos)

        return () => {
            document.removeEventListener("mousemove", updateMousePos)
        }
    })

    return <div className="parallax-frame" style={{ "--x": mousePos.x, "--y": mousePos.y } as React.CSSProperties} {...rest}>
        {children}
    </div>
}