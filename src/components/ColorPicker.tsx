import { useState } from "react"

interface ColorPickerProps {
    initialColor: string;
    onApply: (color: string) => void;
}

const presetColors = ["#C78C74", "#EEE8DF", "#D8A38C", "#B6363F", "#87294D", "#551B45"]

function ColorPicker({ initialColor, onApply }: ColorPickerProps) {
    const [color, setColor] = useState(initialColor)

    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-2xl font-semibold">Choose a color</h2>
                <p className="mt-1 text-sm text-gray-500">Pick a custom color or choose one of the presets.</p>
            </div>

            <div className="flex items-center gap-4 rounded-xl border border-gray-200 p-4">
                <div
                    className="h-16 w-16 shrink-0 rounded-lg border border-black/10"
                    style={{ backgroundColor: color }}
                    aria-label={`Color preview: ${color}`}
                />
                <div className="min-w-0">
                    <label htmlFor="color-picker-input" className="block text-sm font-medium">
                        Custom color
                    </label>
                    <input
                        id="color-picker-input"
                        type="color"
                        value={color}
                        onChange={(event) => setColor(event.target.value.toUpperCase())}
                        className="mt-2 h-10 w-16 cursor-pointer rounded border-0 bg-transparent p-0"
                    />
                    <span className="ml-3 font-mono text-sm">{color}</span>
                </div>
            </div>

            <div>
                <p className="mb-3 text-sm font-medium">Presets</p>
                <div className="flex flex-wrap gap-3">
                    {presetColors.map((preset) => (
                        <button
                            key={preset}
                            type="button"
                            onClick={() => setColor(preset)}
                            aria-label={`Choose ${preset}`}
                            aria-pressed={color === preset}
                            className={`h-10 w-10 rounded-full border border-black/10 ${
                                color === preset ? "ring-2 ring-black ring-offset-2" : ""
                            }`}
                            style={{ backgroundColor: preset }}
                        />
                    ))}
                </div>
            </div>

            <button
                type="button"
                onClick={() => onApply(color)}
                className="w-full rounded-full bg-[#1B1D21] px-5 py-3 font-medium text-white hover:bg-black"
            >
                Apply color
            </button>
        </div>
    )
}

export default ColorPicker