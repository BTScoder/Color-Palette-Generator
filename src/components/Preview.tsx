
function Preview({ colorPalette }: { colorPalette: any }) {
    // console.log(colorPalette)
    const checkColorBrightness = (r: number, g: number, b: number) => {
        const brightness = (r * 299 + g * 587 + b * 114) / 1000
        return brightness
    }

    const assignBrightnessLevels = (colorPalette: any) => {
        const [lightest, light, mid, dark, darkest] = [...colorPalette].sort((a, b) => {
            return checkColorBrightness(b.rgb.r, b.rgb.g, b.rgb.b) - checkColorBrightness(a.rgb.r, a.rgb.g, a.rgb.b)
        })
        return { lightest, light, mid, dark, darkest }
    }
    const colorObject = assignBrightnessLevels(colorPalette)
    // console.log(colorObject)
    // const {lightest, light, mid, dark, darkest} = assignBrightnessLevels(colorPalette)
    return (
        <>
            <main className="min-h-screen w-full bg-gray-50 px-4 py-6 sm:px-8 sm:py-10"
            // style={{
            //     backgroundColor: colorObject?.lightest?.hex?.value ?? '#EEE8DF',

            // }}
            >
                <nav className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4"
                    style={{
                        color: colorObject?.darkest?.hex?.value ?? '#551B45'
                    }}
                >
                    <h1 className="text-2xl font-semibold sm:text-3xl">Margiold Studios</h1>

                    <div className="flex items-center gap-4 text-sm sm:gap-10 sm:text-base">
                        <p>Work</p>
                        <p>Journal</p>
                        <p>About</p>
                    </div>
                </nav>

                <div className="mt-12 grid grid-cols-1 items-center gap-12 sm:mt-16 sm:px-8 lg:grid-cols-2 lg:gap-10 lg:px-20">
                    <div className="w-full max-w-160 space-y-6 sm:space-y-10">
                        <p className="text-5xl font-semibold leading-[1.05] sm:text-6xl lg:text-[76px]"
                            style={{
                                color: colorObject?.darkest?.hex?.value ?? '#551B45'
                            }}
                        >Colors that feels like a sunset</p>
                        <p
                            style={{
                                color: colorObject?.darkest?.hex?.value ?? '#551B45'
                            }}
                        >A calm, warm system for brands that want to be remembered.</p>
                        <div className="flex flex-wrap gap-3 sm:gap-6">
                            <button className="rounded-3xl bg-[#B6363F] px-5 py-3 text-xs font-semibold text-white sm:px-7.5"
                                style={{
                                    backgroundColor: colorObject?.mid?.hex?.value ?? '#B6363F',
                                }}
                            >Start a project</button>
                            <button className="rounded-3xl border-2 border-[#B6363F] px-5 py-3 text-xs font-semibold text-[#B6363F] sm:px-7.5"
                                style={{
                                    border: `2px solid ${colorObject?.mid?.hex?.value ?? '#B6363F'}`,
                                    color: colorObject?.mid?.hex?.value ?? '#B6363F'
                                }}
                            >See our work</button>
                        </div>
                    </div>


                    <div className="relative mx-auto aspect-square w-full max-w-100">
                        <div className="absolute inset-0 rounded-t-full bg-[#B6363F]"
                            style={{
                                background: colorObject?.lightest?.hex?.value
                            }}
                        />
                        <div className="absolute bottom-[8%] left-[-5%] h-1/2 w-1/2 rounded-full bg-purple-950"
                            style={{
                                background: colorObject?.darkest?.hex?.value
                            }}
                        />
                        <div className="absolute bottom-[8%] right-[-5%] h-[30%] w-[30%] rounded-2xl bg-orange-950"
                            style={{
                                background: colorObject?.mid?.hex?.value
                            }}
                        />
                    </div>
                </div>
            </main>
        </>
    )
}

export default Preview