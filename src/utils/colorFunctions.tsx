const hexToRgb = (hex: string) => {
    const cleanHex = hex.replace('#', '')

    const r = parseInt(cleanHex.substring(0, 2), 16);
    const g = parseInt(cleanHex.substring(2, 4), 16);
    const b = parseInt(cleanHex.substring(4, 6), 16)
    return { r, g, b }
}

export const generateRandomColors = () => {
    // const randomColors = Array.from({ length: 5 }, () => {
    //     const hue = Math.floor(Math.random() * 360);
    //     const saturation = Math.floor(Math.random() * 100);
    //     const lightness = Math.floor(Math.random() * 100);
    //     return `hsl(${hue}, ${saturation}%, ${lightness}%)`;
    // })
    const randomColors = Array.from({ length: 5 }, () => {
        const randomColor = Math.floor(Math.random() * 16777215)

        // return `#${randomColor.toString(16).padStart(6, "0")}`
        const hexValue = `#${randomColor.toString(16).padStart(6, "0")}`

        const rgbValue = hexToRgb(hexValue)

        return {
            hex: {
                value: hexValue
            },
            rgb: {
                r: rgbValue.r,
                g: rgbValue.g,
                b: rgbValue.b
            }

        }
    })

    return randomColors;
}

export const generateColorScheme = async (color: string, mode: string) => {
    try {
        const response = await fetch(`https://www.thecolorapi.com/scheme?hex=${color.replace('#', '')}&format=json&mode=${mode}&count=5`);
        const data = await response.json();
        return data
    } catch (err) {
        console.log(err)
    }
}

