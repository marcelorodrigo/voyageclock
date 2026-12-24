import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { nextTick } from 'vue'
import HomePage from '../../app/pages/index.vue'

// jsdom gives SVG paths a plain SVGElement prototype with no path geometry.
const svgProto = SVGElement.prototype as unknown as {
  getTotalLength?: () => number
  getPointAtLength?: (length: number) => DOMPoint
}

describe('home page flight arc', () => {
  let frames: FrameRequestCallback[]
  let scrollY = 0

  function flushFrames() {
    while (frames.length) frames.shift()!(16)
  }

  beforeEach(() => {
    frames = []
    scrollY = 0
    svgProto.getTotalLength = () => 100
    svgProto.getPointAtLength = length => ({ x: length, y: length / 2 }) as DOMPoint
    vi.stubGlobal('requestAnimationFrame', (callback: FrameRequestCallback) => {
      frames.push(callback)
      return frames.length
    })
    vi.stubGlobal('cancelAnimationFrame', () => {})
    Object.defineProperty(window, 'scrollY', { configurable: true, get: () => scrollY })
    Object.defineProperty(window, 'innerHeight', { configurable: true, value: 800 })
  })

  afterEach(() => {
    delete svgProto.getTotalLength
    delete svgProto.getPointAtLength
    vi.unstubAllGlobals()
    delete (window as unknown as Record<string, unknown>).scrollY
    delete (window as unknown as Record<string, unknown>).innerHeight
  })

  it('moves the indicator along the arc with scroll and clamps at both ends', async () => {
    const component = await mountSuspended(HomePage)
    const marker = () => component.get('svg g').attributes('transform')

    expect(marker()).toBe('translate(0 0)')

    scrollY = 400
    window.dispatchEvent(new Event('scroll'))
    flushFrames()
    await nextTick()
    expect(marker()).toBe('translate(50 25)')

    scrollY = 5000
    window.dispatchEvent(new Event('scroll'))
    flushFrames()
    await nextTick()
    expect(marker()).toBe('translate(100 50)')

    scrollY = 0
    window.dispatchEvent(new Event('scroll'))
    flushFrames()
    await nextTick()
    expect(marker()).toBe('translate(0 0)')

    component.unmount()
  })

  it('recomputes the indicator when the window is resized', async () => {
    scrollY = 400
    const component = await mountSuspended(HomePage)
    const marker = () => component.get('svg g').attributes('transform')

    expect(marker()).toBe('translate(50 25)')

    Object.defineProperty(window, 'innerHeight', { configurable: true, value: 1600 })
    window.dispatchEvent(new Event('resize'))
    flushFrames()
    await nextTick()

    expect(marker()).toBe('translate(25 12.5)')
    component.unmount()
  })
})
