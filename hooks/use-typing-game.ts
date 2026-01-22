"use client"

import React from "react"
import { useState, useCallback, useEffect } from "react"
import { getRandomText, calculateLevel, type Level } from "@/lib/typing-data"

export interface TypingStats {
  correct: number
  errors: number
  level: Level
}

export function useTypingGame() {
  const [targetText, setTargetText] = useState("")
  const [typedText, setTypedText] = useState("")
  const [stats, setStats] = useState<TypingStats>({ correct: 0, errors: 0, level: 1 })

  // Initialize with random text
  useEffect(() => {
    setTargetText(getRandomText(1))
  }, [])

  // Get the current character to type
  const currentKey = targetText[typedText.length] || ""

  // Auto-advance to new text when finished
  useEffect(() => {
    if (targetText && typedText.length >= targetText.length) {
      // Small delay before showing new text
      const timer = setTimeout(() => {
        // Check for level up
        const newLevel = calculateLevel(stats.correct, stats.errors)
        if (newLevel !== stats.level) {
          setStats((prev) => ({ ...prev, level: newLevel }))
        }
        setTargetText(getRandomText(stats.level))
        setTypedText("")
      }, 500)
      return () => clearTimeout(timer)
    }
  }, [typedText, targetText, stats.correct, stats.errors, stats.level])

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      const key = e.key

      // Handle backspace
      if (key === "Backspace") {
        e.preventDefault()
        setTypedText((prev) => prev.slice(0, -1))
        return
      }

      // Only allow single characters
      if (key.length !== 1) return
      e.preventDefault()

      const expectedChar = targetText[typedText.length]

      // Check if correct
      if (key === expectedChar) {
        setStats((prev) => {
          const newCorrect = prev.correct + 1
          const newLevel = calculateLevel(newCorrect, prev.errors)
          return { ...prev, correct: newCorrect, level: newLevel }
        })
      } else {
        setStats((prev) => ({ ...prev, errors: prev.errors + 1 }))
      }

      setTypedText((prev) => prev + key)
    },
    [typedText, targetText]
  )

  return {
    targetText,
    typedText,
    currentKey,
    stats,
    handleKeyDown,
  }
}
