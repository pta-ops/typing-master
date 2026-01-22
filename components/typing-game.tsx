"use client"

import { useRef, useEffect, useState } from "react"
import { useTypingGame } from "@/hooks/use-typing-game"
import { TypingDisplay } from "@/components/typing-display"
import { KeyboardVisual } from "@/components/keyboard-visual"
import { levelNames } from "@/lib/typing-data"


export function TypingGame() {
  const containerRef = useRef<HTMLDivElement>(null)
  const {
    targetText,
    typedText,
    currentKey,
    stats,
    handleKeyDown,
  } = useTypingGame()

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.focus()
    }
  }, [])


  return (
    <div className="min-h-screen bg-background flex flex-col">
       <main 
        ref={containerRef}
        tabIndex={0}
        onKeyDown={handleKeyDown}
        className="flex-1 flex flex-col items-center justify-center p-4 gap-4 outline-none"
      >

        {/* Typing Area - The letters to type */}
        <TypingDisplay
          targetText={targetText}
          typedText={typedText}
          isActive={typedText.length > 0}
        />

        {/* Keyboard - Shows which key to press */}
        <KeyboardVisual currentKey={currentKey} />

        {/* Simple live score with level */}
        <div className="flex flex-col items-center gap-2">
          <div className="px-3 py-1.5 rounded-full bg-card border-2 border-foreground">
            <span className="font-bold text-base">Level {stats.level}: {levelNames[stats.level]}</span>
          </div>
          <div className="flex items-center gap-4 text-lg">
            <span className="text-green-600 font-bold">
              {stats.correct} correct
            </span>
            <span className="text-red-600 font-bold">
              {stats.errors} mistakes
            </span>
          </div>
        </div>

        {/* Click to focus hint */}
        <p className="text-sm text-muted-foreground">
          Click here and start typing
        </p>
      </main>
    </div>
  )
}
