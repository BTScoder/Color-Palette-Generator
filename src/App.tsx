import { useState } from "react"
import { LockOpen, Copy, RefreshCw, Pipette, Lock } from "lucide-react"
import { generateRandomColors, generateColorScheme } from "./utils/colorFunctions"
import { handleColorBrightness } from "./utils/handleColorBrightness"
import Modal from "./components/Modal"
import ColorPicker from "./components/ColorPicker"
import Preview from "./components/Preview"
function App() {
  const [lockedColor, setLockedColor] = useState("#C78C74")
  const [selectedHarmony, setSelectedHarmony] = useState("Random")
  // const harmonyRef
  const [colorScheme, setColorScheme] = useState<any[]>([])
  // const colorSchemeRef = useRed
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isPreview, setIsPreview] = useState(false)

  const harmonies = [
    { name: "Random", description: "A fresh mix of colours, picked just for you", urlName: "random" },
    { name: "Monochrome", description: "One hue, layered from light to dark", urlName: "monochrome" },
    { name: "Analogic", description: "Calm colours that sit side by side", urlName: "analogous" },
    { name: "Complement", description: "Bold contrast from opposite hues", urlName: "complementary" },
    { name: "Triad", description: "Balanced energy from three hues", urlName: "triad" },
  ]

  const handleColorScheme = async () => {
    if (selectedHarmony === "Random") {
      const randomColors = generateRandomColors()
      setColorScheme(randomColors)
      return
    }

    const generatedColors = await generateColorScheme(lockedColor, selectedHarmony.toLowerCase())

    setColorScheme(generatedColors.colors)


  }

  // console.log(colorScheme)

  return (
    <>
      <div className="min-h-screen w-full bg-gray-50 font-DM">
        {isModalOpen && (<Modal setIsModalOpen={setIsModalOpen} isModalOpen={isModalOpen}>
          <ColorPicker
            initialColor={lockedColor}
            onApply={(color) => {
              setLockedColor(color)
              setIsModalOpen(false)
            }}
          />
        </Modal>)}

        <nav className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3 px-4 py-4 sm:px-6 lg:flex-nowrap lg:px-12 lg:py-6">
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-semibold sm:text-[28px]">paintbox</h1>
            <div className="space-x-1">
              <span className="inline-block h-3.5 w-3.5 rounded-full bg-[#EEE8DF]"></span>
              <span className="inline-block h-3.5 w-3.5 rounded-full bg-[#D8A38C]"></span>
              <span className="inline-block h-3.5 w-3.5 rounded-full bg-[#B6363F]"></span>
              <span className="inline-block h-3.5 w-3.5 rounded-full bg-[#87294D]"></span>
              <span className="inline-block h-3.5 w-3.5 rounded-full bg-[#551B45]"></span>
            </div>

          </div>


          <div className="order-3 flex w-full items-center justify-center gap-3 border-t border-gray-200 pt-2 lg:order-0 lg:w-auto lg:border-0 lg:pt-0">
            <button className="flex items-center gap-2 rounded-4xl border-2 border-[#1B1D21] bg-[#EDEDE8] px-3 py-2 text-xs sm:px-5 sm:text-sm"
              onClick={() => setIsPreview(false)}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"></rect><path d="M9 4v16M15 4v16"></path></svg>
              Palette
            </button>
            <button className="flex items-center gap-2 rounded-4xl px-3 py-2 text-xs sm:px-5 sm:text-sm"
              onClick={() => setIsPreview(true)}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"></rect><path d="M7 9h10M7 13h6"></path></svg>
              Preview
            </button>
          </div>



          <div className="order-2 flex w-full items-center justify-between gap-2 lg:order-0 lg:w-auto lg:justify-start lg:gap-3">
            <button className="flex items-center gap-2 rounded-4xl border-2 border-[#1B1D21] bg-[#EDEDE8] px-3 py-2 text-xs sm:px-5 sm:text-sm"
              onClick={() => setIsModalOpen(true)}
            >
              <Pipette className="h-4 w-4" />
              Color Picker
            </button>
            <button className="flex items-center gap-2 rounded-4xl px-3 py-2 text-xs sm:px-5 sm:text-sm">
              <div className="h-4 w-4 rounded-full border-2 "
                style={{
                  backgroundColor: lockedColor
                }}
              />
              Locked Color
            </button>
          </div>
        </nav>
        {isPreview ? <Preview colorPalette={colorScheme} /> : (
          <>
            <main className="px-4 py-3 sm:px-6 lg:px-12">
              {/* Color divs */}
              <div className="grid h-auto w-full grid-cols-2 gap-3 sm:grid-cols-3 lg:h-169.5 lg:grid-cols-5">


                {!colorScheme.length ? (
                  <>

                    <div className="flex min-h-55 items-end rounded-2xl bg-[#EEE8DF] px-3 py-4 sm:min-h-75 sm:px-5 sm:py-5 lg:min-h-0">
                      <div className="space-y-5">
                        <button className="px-6 py-2 flex items-center gap-3 border-2 border-black rounded-4xl">
                          <LockOpen className="h-4 w-4" />
                          Lock
                        </button>

                        <p className="flex items-center gap-2 text-xl font-bold sm:gap-3 sm:text-[28px]"

                        >
                          #EEE8DF

                          <Copy className="h-4 w-4" />
                        </p>
                      </div>

                    </div>



                    <div className="min-h-55 rounded-2xl bg-[#D8A38C] sm:min-h-75 lg:min-h-0">

                    </div>
                    <div className="min-h-55 rounded-2xl bg-[#B6363F] sm:min-h-75 lg:min-h-0">

                    </div>
                    <div className="min-h-55 rounded-2xl bg-[#87294D] sm:min-h-75 lg:min-h-0">

                    </div>
                    <div className="min-h-55 rounded-2xl bg-[#551B45] sm:min-h-75 lg:min-h-0">

                    </div>
                  </>

                ) : (
                  colorScheme?.map((color: any, index: number) => (
                    <div className="group flex min-h-55 items-end rounded-2xl px-3 py-4 sm:min-h-75 sm:px-5 sm:py-5 lg:min-h-0"
                      key={index}

                      style={{
                        // backgroundColor: selectedHarmony === "Random" ? color : color?.hex?.value
                        backgroundColor: color?.hex?.value
                      }}
                    >
                      <div className="space-y-5">
                        {/* {lockedColor === color?.hex?.value ? (
                      <button
                        className="px-6 py-2  items-center gap-3 border-2 border-black rounded-4xl hidden group-hover:flex transition-all duration-150 ease-in"
                        onClick={() => setLockedColor("")}
                      >
                        <LockOpen className="h-4 w-4" />
                        Unlock
                      </button>
                    ) : (
                      <button
                        className="px-6 py-2  items-center gap-3 border-2 border-black rounded-4xl hidden group-hover:flex transition-all duration-150 ease-in"
                        onClick={() => setLockedColor(color?.hex?.value)}
                      >
                        <LockOpen className="h-4 w-4" />
                        Lock
                      </button>
                    )} */}
                        <button
                          className={`px-6 py-2  items-center gap-3 border-2 border-black rounded-4xl  group-hover:flex transition-all duration-150 ease-in ${lockedColor === color?.hex?.value ? "bg-black text-white flex" : "hidden"} `}
                          onClick={() => setLockedColor(color?.hex?.value)}
                        >
                          {lockedColor === color?.hex?.value ? (
                            <>
                              <Lock className="h-4 w-4" />
                              Locked
                            </>

                          ) : (
                            <>
                              <LockOpen className="h-4 w-4" />
                              Lock
                            </>
                          )}

                        </button>

                        <p className="flex items-center gap-2 text-xl font-bold sm:gap-3 sm:text-[28px]"
                          // style={{
                          //   color: selectedHarmony === "Random" ? "black" : handleColorBrightness(color?.rgb.r, color?.rgb.g, color?.rgb.b)
                          // }}
                          style={{
                            color: handleColorBrightness(color?.rgb.r, color?.rgb.g, color?.rgb.b)
                          }}
                        >
                          {/* {selectedHarmony === "Random" ? color : color.hex.value} */}
                          {color?.hex?.value.toUpperCase()}

                          <Copy className="h-4 w-4" />
                        </p>
                      </div>

                    </div>
                  ))
                )}
              </div>
            </main >

            <footer className="grid grid-cols-[1fr_1fr_1fr] items-center gap-6 bg-[#f7f7f5] px-12 py-5 max-[800px]:grid-cols-[1fr_auto] max-[800px]:gap-3 max-[800px]:px-5 max-[800px]:py-4">
              <div className="flex items-center gap-1.5 max-[800px]:col-span-full max-[800px]:justify-between max-[800px]:gap-0" aria-label="Color harmony">
                {harmonies.map(({ name }) => (
                  <button
                    key={name}
                    type="button"
                    className={`flex min-w-18 flex-col items-center justify-center gap-1.5 rounded-xl border-[1.5px] px-[0.45rem] py-[0.4rem] text-[0.625rem] font-semibold whitespace-nowrap text-[#24262a] transition-colors hover:bg-[#eeefed] max-[800px]:min-w-0 max-[800px]:px-[0.35rem] max-[420px]:text-[0.55rem] ${selectedHarmony === name
                      ? "border-[#55595d] bg-[#eeefed]"
                      : "border-transparent bg-transparent"
                      }`}
                    aria-pressed={selectedHarmony === name}
                    onClick={() => setSelectedHarmony(name)}
                  >
                    <span className={`h-5 w-5 rounded-full border-2 border-[#d5d9d8] bg-conic-wheel shadow-[inset_0_0_0_0.2rem_#f7f7f5] wheel-${name.toLowerCase()}`} aria-hidden="true" />
                    <span>{name}</span>
                  </button>
                ))}
              </div>

              <p className="m-0 text-center text-xs text-[#66696d] max-[800px]:text-left" aria-live="polite">
                {harmonies.find(({ name }) => name === selectedHarmony)?.description}
              </p>

              <button type="button" className="inline-flex min-w-46 items-center justify-center justify-self-end gap-2.5 rounded-full border-0 bg-[#1b1d21] px-4 py-[0.65rem] text-xs font-bold text-white transition-colors hover:bg-[#34373b] max-[800px]:min-w-0 max-[420px]:px-3"
                onClick={() => handleColorScheme()}
              >
                <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Generate</span>
                <kbd className="rounded-[0.3rem] border border-[#9a9da0] px-1.5 py-px font-DM text-[0.625rem] font-medium text-[#d7d8d9] max-[420px]:hidden">Space</kbd>
              </button>
            </footer>
          </>

        )}

      </div >
    </>
  )
}

export default App
