"use client"

import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"

const keyboardRows = [
  // Number row
  ["`", "1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "-", "=", "Backspace"],
  // QWERTY row
  ["Tab", "Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P", "[", "]", "\\"],
  // ASDF row
  ["CapsLock", "A", "S", "D", "F", "G", "H", "J", "K", "L", ";", "'", "Enter"],
  // ZXCV row
  ["Shift", "Z", "X", "C", "V", "B", "N", "M", ",", ".", "/", "Shift"],
  // Bottom row
  ["Ctrl", "Alt", "Space", "Alt", "Ctrl"],
]

// Color each key by finger - bold distinct colors
const fingerColors: Record<string, string> = {
  // Left pinky - red
  "`": "bg-red-500 text-white",
  "1": "bg-red-500 text-white",
  q: "bg-red-500 text-white",
  a: "bg-red-500 text-white",
  z: "bg-red-500 text-white",
  tab: "bg-red-500 text-white",
  capslock: "bg-red-500 text-white",
  shift: "bg-red-500 text-white",
  ctrl: "bg-red-500 text-white",

  // Left ring - orange
  "2": "bg-orange-500 text-white",
  w: "bg-orange-500 text-white",
  s: "bg-orange-500 text-white",
  x: "bg-orange-500 text-white",

  // Left middle - yellow
  "3": "bg-yellow-400 text-black",
  e: "bg-yellow-400 text-black",
  d: "bg-yellow-400 text-black",
  c: "bg-yellow-400 text-black",

  // Left index - green
  "4": "bg-green-500 text-white",
  "5": "bg-green-500 text-white",
  r: "bg-green-500 text-white",
  t: "bg-green-500 text-white",
  f: "bg-green-500 text-white",
  g: "bg-green-500 text-white",
  v: "bg-green-500 text-white",
  b: "bg-green-500 text-white",

  // Right index - blue
  "6": "bg-blue-500 text-white",
  "7": "bg-blue-500 text-white",
  y: "bg-blue-500 text-white",
  u: "bg-blue-500 text-white",
  h: "bg-blue-500 text-white",
  j: "bg-blue-500 text-white",
  n: "bg-blue-500 text-white",
  m: "bg-blue-500 text-white",

  // Right middle - purple
  "8": "bg-purple-500 text-white",
  i: "bg-purple-500 text-white",
  k: "bg-purple-500 text-white",
  ",": "bg-purple-500 text-white",

  // Right ring - pink
  "9": "bg-pink-500 text-white",
  "0": "bg-pink-500 text-white",
  o: "bg-pink-500 text-white",
  l: "bg-pink-500 text-white",
  ".": "bg-pink-500 text-white",

  // Right pinky - cyan
  "-": "bg-cyan-500 text-black",
  "=": "bg-cyan-500 text-black",
  "[": "bg-cyan-500 text-black",
  "]": "bg-cyan-500 text-black",
  "\\": "bg-cyan-500 text-black",
  ";": "bg-cyan-500 text-black",
  "'": "bg-cyan-500 text-black",
  "/": "bg-cyan-500 text-black",
  enter: "bg-cyan-500 text-black",
  backspace: "bg-cyan-500 text-black",

  // Thumbs - gray
  space: "bg-gray-400 text-black",

  // Neutral / utility keys
  alt: "bg-slate-600 text-white",
};

// Key width mappings for different sized keys
const keyWidths: Record<string, string> = {
  Backspace: "w-12 md:w-16",
  Tab: "w-10 md:w-14",
  CapsLock: "w-12 md:w-16",
  Enter: "w-12 md:w-16",
  Shift: "w-16 md:w-20",
  Space: "w-64 md:w-80",
  default: "w-8 md:w-10",
};


interface KeyboardVisualProps {
  currentKey?: string
}

export function KeyboardVisual({ currentKey }: KeyboardVisualProps) {
  const [pressedKey, setPressedKey] = useState<string>("")

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.key === " " ? "Space" : e.key.toUpperCase()
      setPressedKey(key)
    }
    const handleKeyUp = () => setPressedKey("")
    
    window.addEventListener("keydown", handleKeyDown)
    window.addEventListener("keyup", handleKeyUp)
    return () => {
      window.removeEventListener("keydown", handleKeyDown)
      window.removeEventListener("keyup", handleKeyUp)
    }
  }, [])

  const normalizedCurrent = currentKey === " " ? "Space" : currentKey?.toUpperCase()

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="rounded-2xl border-2 bg-card p-2 md:p-3">
        <div className="space-y-1 md:space-y-1.5">
          {keyboardRows.map((row, rowIndex) => (
            <div key={rowIndex} className="flex justify-center gap-1 md:gap-1.5 px-2">
              {row.map((key) => {
                const isNext = key === normalizedCurrent
                const isPressed = key === pressedKey
                
                return (
                  <div
                    key={key}
                    className={cn(
                      "flex items-center justify-center rounded-lg border-2 border-black/30 font-bold transition-all h-10 md:h-12 text-xs md:text-sm",
                      keyWidths[key] || keyWidths.default,
                      fingerColors[key.toLowerCase()] || "bg-gray-300 text-black",
                      isPressed && "scale-90 brightness-75",
                      isNext && "ring-[6px] ring-yellow-300 scale-125 shadow-[0_0_30px_10px_rgba(253,224,71,0.8)] z-10"
                    )}
                    style={isNext ? { animation: "glow 0.8s ease-in-out infinite alternate" } : {}}
                  >
                    {key === "Space" ? "SPACE" :
                     key === "Backspace" ? "⌫" :
                     key === "Enter" ? "↵" :
                     key === "CapsLock" ? "CAPS" :
                     key === "Shift" ? "⇧" :
                     key === "Ctrl" ? "CTRL" :
                     key === "Alt" ? "ALT" :
                     key === "Tab" ? "⇥" :
                     key}
                  </div>
                )
              })}
            </div>
          ))}
        </div>

        {/* Finger color legend */}
        <div className="mt-2 space-y-1">
          <p className="text-center text-xs font-semibold text-foreground">Touch Typing Finger Guide:</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-1 text-xs">
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 rounded bg-red-500"></div>
              <span>Left Pinky</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 rounded bg-orange-500"></div>
              <span>Left Ring</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 rounded bg-yellow-400"></div>
              <span>Left Middle</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 rounded bg-green-500"></div>
              <span>Left Index</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 rounded bg-blue-500"></div>
              <span>Right Index</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 rounded bg-purple-500"></div>
              <span>Right Middle</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 rounded bg-pink-500"></div>
              <span>Right Ring</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 rounded bg-cyan-500"></div>
              <span>Right Pinky</span>
            </div>
          </div>
        </div>

        {/* Simple hint */}
        <p className="mt-3 text-center text-sm text-muted-foreground">
          Find the <span className="font-bold text-foreground">glowing key</span> and press it!
        </p>
      </div>
    </div>
  )
}
