import { cleanup } from '@testing-library/react'
import '@testing-library/jest-dom/vitest'
import { afterEach, vi } from 'vitest'

vi.mock('framer-motion', async () => {
  const React = await vi.importActual<typeof import('react')>('react')
  const cache = new Map<string, (props: { children?: React.ReactNode; [key: string]: unknown }) => React.ReactElement>()
  const motion = new Proxy({}, {
    get: (_target, tag: string) => {
      if (!cache.has(tag)) cache.set(tag, ({ children, initial: _initial, animate: _animate, exit: _exit, transition: _transition, whileInView: _whileInView, whileHover: _whileHover, viewport: _viewport, variants: _variants, layout: _layout, ...props }) => React.createElement(tag, props, children))
      return cache.get(tag)
    },
  })
  return { motion, AnimatePresence: ({ children }: { children: React.ReactNode }) => children, useReducedMotion: () => false }
})

afterEach(() => {
  cleanup()
  localStorage.clear()
  vi.useRealTimers()
  vi.restoreAllMocks()
})
