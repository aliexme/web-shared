// @vitest-environment happy-dom
import { render } from '@testing-library/react'
import type { EffectCallback } from 'react'
import { describe, expect, it, vi } from 'vitest'

import { useDidMount } from './useDidMount'

const Probe = ({ effect }: { effect: EffectCallback }) => {
  useDidMount(effect)

  return null
}

describe('useDidMount', () => {
  it('should call effect once after mount', () => {
    const effect = vi.fn()

    const { unmount } = render(<Probe effect={effect} />)

    expect(effect).toHaveBeenCalledTimes(1)

    unmount()

    expect(effect).toHaveBeenCalledTimes(1)
  })
})
