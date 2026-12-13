import React, { useState, useRef, useEffect, useCallback } from 'react'

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'

export default function ScrambleText({ text, className = '', triggerOnMount = false, renderText }) {
  const [displayText, setDisplayText] = useState(text)
  const intervalRef = useRef(null)

  const runScramble = useCallback(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplayText(text)
      return
    }

    let iteration = 0
    if (intervalRef.current) clearInterval(intervalRef.current)

    intervalRef.current = setInterval(() => {
      setDisplayText(
        text
          .split('')
          .map((char, index) => {
            if (char === ' ') return ' '
            if (index < iteration) return text[index]
            return CHARS[Math.floor(Math.random() * CHARS.length)]
          })
          .join('')
      )

      iteration += 1 / 2
      if (iteration >= text.length) {
        clearInterval(intervalRef.current)
        intervalRef.current = null
        setDisplayText(text)
      }
    }, 24)
  }, [text])

  useEffect(() => {
    if (triggerOnMount) runScramble()
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [triggerOnMount, runScramble])

  return (
    <span
      onMouseEnter={runScramble}
      className={className}
    >
      {renderText ? renderText(displayText) : displayText}
    </span>
  )
}
