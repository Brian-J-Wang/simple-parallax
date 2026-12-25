import "../styles/parallax.css"
import { clamp0to100 } from "../utils/math.ts";
import type { ParallaxControllerConfig } from "./ParallaxController.types.ts";

const DEFAULT_CONFIG: ParallaxControllerConfig = {
    viewportPerspective: "perspective",
    mouseTracking: "frame",
    intensity: 1,
    focalPoint: 0
}

class ParallaxController {
    targetElement: HTMLElement;
    config: ParallaxControllerConfig = DEFAULT_CONFIG;

    constructor(targetElement: HTMLElement, config: Partial<ParallaxControllerConfig>) {
        this.targetElement = targetElement
        this.updateConfig(config)
    }

    updateConfig(update: Partial<ParallaxControllerConfig>) {
        this.config = { ...this.config, ...update }

        this.targetElement.style.setProperty("--intensity", this.config.intensity.toString())
        this.targetElement.style.setProperty("--focalPoint", `${-this.config.focalPoint}px`)
    }

    activate() {
        let rafId = 0
        let clientX = 0
        let clientY = 0

        const update = () => {
            rafId = 0
            let x: number
            let y: number

            if (this.config.mouseTracking === "frame") {
                const rect = this.targetElement.getBoundingClientRect()
                x = rect.width > 0 ? ((clientX - rect.left) / rect.width) * 100 : 0
                y = rect.height > 0 ? ((clientY - rect.top) / rect.height) * 100 : 0
            } else {
                x = window.innerWidth > 0 ? (clientX / window.innerWidth) * 100 : 0
                y = window.innerHeight > 0 ? (clientY / window.innerHeight) * 100 : 0
            }

            this.targetElement.style.setProperty("--xPercent", `${clamp0to100(x)}%`)
            this.targetElement.style.setProperty("--yPercent", `${clamp0to100(y)}%`)
        }

        const updateMousePos = (event: MouseEvent) => {
            clientX = event.clientX
            clientY = event.clientY
            if (!rafId) rafId = requestAnimationFrame(update)
        }

        document.addEventListener("mousemove", updateMousePos, { passive: true })

        const deactivate = () => {
            document.removeEventListener("mousemove", updateMousePos)
            if (rafId) cancelAnimationFrame(rafId)
        }

        return {
            deactivate
        }
    }

}

export default ParallaxController;