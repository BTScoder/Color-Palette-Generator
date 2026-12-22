export const handleColorBrightness = (r: number, g: number, b: number) => {
    const brightness = (r * 299 + g * 587 + b * 114) / 1000;

    if (brightness > 127) {
        return "black"
    } else {
        return "white"
    }
}