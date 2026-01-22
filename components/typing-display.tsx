"use client"

import { cn } from "@/lib/utils"

interface TypingDisplayProps {
  targetText: string
  typedText: string
  isActive: boolean
}

export function TypingDisplay({ targetText, typedText, isActive }: TypingDisplayProps) {
  return (
    <div
      className={cn(
        "relative rounded-3xl border-4 bg-white dark:bg-slate-900 p-6 md:p-8 transition-all cursor-pointer w-full max-w-5xl",
        isActive ? "border-black dark:border-white shadow-xl" : "border-gray-300 dark:border-gray-600"
      )}
    >
      {/* The text to type */}
      <div className="text-3xl md:text-4xl font-mono leading-relaxed tracking-widest text-center select-none">
        {targetText.split("").map((char, index) => {
          const isTyped = index < typedText.length
          const isCorrect = typedText[index] === char
          const isCurrent = index === typedText.length

          return (
            <span
              key={index}
              className={cn(
                "inline-block transition-all mx-0.5",
                isTyped && isCorrect && "text-green-600 dark:text-green-400",
                isTyped && !isCorrect && "text-white bg-red-500 rounded px-1",
                isCurrent && "bg-yellow-300 text-black rounded px-1 shadow-[0_0_15px_5px_rgba(253,224,71,0.6)]",
                !isTyped && !isCurrent && "text-black dark:text-white"
              )}
              style={isCurrent ? { animation: "glow 0.8s ease-in-out infinite alternate" } : {}}
            >
              {char === " " ? "\u00A0" : char}
            </span>
          )
        })}
      </div>

      {/* Click to start */}
      {!targetText && (
        <div className="absolute inset-0 flex items-center justify-center bg-card/95 backdrop-blur rounded-3xl">
          <div className="text-center">
            <p className="text-2xl md:text-3xl font-bold text-foreground mb-2">
              Click here to start!
            </p>
            <p className="text-muted-foreground">
              Then press the keys you see
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
