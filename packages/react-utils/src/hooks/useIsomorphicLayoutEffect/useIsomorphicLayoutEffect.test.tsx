// @vitest-environment happy-dom
import { render } from '@testing-library/react'
import { type EffectCallback, useEffect } from 'react'
import { describe, expect, it, vi } from 'vitest'

import { useIsomorphicLayoutEffect } from './useIsomorphicLayoutEffect'

interface ProbeProps {
  layoutEffect: EffectCallback
  effect?: EffectCallback
}

const Probe = ({ layoutEffect, effect }: ProbeProps) => {
  useIsomorphicLayoutEffect(layoutEffect, [layoutEffect])
  useEffect(() => effect?.(), [effect])

  return null
}

describe('useIsomorphicLayoutEffect', () => {
  it('should run before passive effects on the client', () => {
    const order: string[] = []

    render(
      <Probe
        layoutEffect={() => {
          order.push('layout')
        }}
        effect={() => {
          order.push('effect')
        }}
      />,
    )

    expect(order).toStrictEqual(['layout', 'effect'])
  })

  it('should run cleanup on unmount', () => {
    const cleanup = vi.fn()

    const { unmount } = render(<Probe layoutEffect={() => cleanup} />)

    expect(cleanup).not.toHaveBeenCalled()

    unmount()

    expect(cleanup).toHaveBeenCalledTimes(1)
  })
})
