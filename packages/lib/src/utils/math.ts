const clamp0to100 = (num: number): number => {
    return Math.max(0, Math.min(100, num))
}

export {
    clamp0to100
}