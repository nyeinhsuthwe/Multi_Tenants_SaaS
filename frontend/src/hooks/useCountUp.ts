import { useEffect, useState } from 'react'

type CountUpOptions = {
  duration?: number
  decimals?: number
}

export function useCountUp(target: number, options: CountUpOptions = {}) {
  const { duration = 1200, decimals = 0 } = options
  const [value, setValue] = useState(0)

  useEffect(() => {
    let start: number | null = null
    let animationFrame: number

    const step = (timestamp: number) => {
      if (!start) start = timestamp
      const progress = Math.min((timestamp - start) / duration, 1)
      const next = target * progress
      setValue(Number(next.toFixed(decimals)))
      if (progress < 1) {
        animationFrame = requestAnimationFrame(step)
      }
    }

    animationFrame = requestAnimationFrame(step)
    return () => cancelAnimationFrame(animationFrame)
  }, [target, duration, decimals])

  return value
}
