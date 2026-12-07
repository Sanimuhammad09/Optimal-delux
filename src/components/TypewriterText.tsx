import React, { useEffect, useState } from 'react'

interface TypewriterTextProps {
  phrases: string[]
  typingSpeed?: number
  deletingSpeed?: number
  pauseDuration?: number
  className?: string
  cursorClassName?: string
}

/**
 * Cycles through phrases with a smooth typewriter reveal and blinking cursor,
 * respecting prefers-reduced-motion.
 */
export function TypewriterText({
  phrases,
  typingSpeed = 48,
  deletingSpeed = 26,
  pauseDuration = 2600,
  className = '',
  cursorClassName = 'bg-primary-fixed',
}: TypewriterTextProps) {
  const [phraseIndex, setPhraseIndex] = useState(0)
  const [displayText, setDisplayText] = useState(phrases[0] ?? '')
  const [isDeleting, setIsDeleting] = useState(false)
  const [hasMounted, setHasMounted] = useState(false)

  useEffect(() => {
    setHasMounted(true)
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReduced || phrases.length === 0) {
      setDisplayText(phrases[0] ?? '')
      return
    }

    // Start typing smoothly from the first character on mount
    setDisplayText('')
  }, [phrases])

  useEffect(() => {
    if (!hasMounted || phrases.length === 0) return

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const currentPhrase = phrases[phraseIndex] ?? ''

    if (!isDeleting && displayText === currentPhrase) {
      const pauseTimer = window.setTimeout(() => setIsDeleting(true), pauseDuration)
      return () => window.clearTimeout(pauseTimer)
    }

    if (isDeleting && displayText === '') {
      setIsDeleting(false)
      setPhraseIndex((prev) => (prev + 1) % phrases.length)
      return
    }

    const delay = isDeleting ? deletingSpeed : typingSpeed
    const timer = window.setTimeout(() => {
      setDisplayText((prev) =>
        isDeleting
          ? currentPhrase.slice(0, Math.max(0, prev.length - 1))
          : currentPhrase.slice(0, prev.length + 1),
      )
    }, delay)

    return () => window.clearTimeout(timer)
  }, [
    hasMounted,
    displayText,
    isDeleting,
    phraseIndex,
    phrases,
    typingSpeed,
    deletingSpeed,
    pauseDuration,
  ])

  return (
    <span className={className}>
      <span>{displayText}</span>
      <span
        aria-hidden="true"
        className={`inline-block w-[3px] h-[0.9em] ml-1.5 align-middle rounded-full animate-pulse ${cursorClassName}`}
      />
    </span>
  )
}
