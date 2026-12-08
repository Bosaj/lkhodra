import { afterEach, describe, expect, it, vi } from 'vitest'
import { assetUrl } from './assetUrl'

describe('assetUrl', () => {
  afterEach(() => {
    vi.unstubAllEnvs()
  })

  it('resolves a root path against the Vite base', () => {
    expect(assetUrl('/images/produce/figue-taounate-1.jpg')).toBe(
      `${import.meta.env.BASE_URL}images/produce/figue-taounate-1.jpg`
    )
  })

  it('keeps the GitHub Pages sub-path in front of local images', () => {
    vi.stubEnv('BASE_URL', '/lkhodra/')
    expect(assetUrl('/images/produce/figue-taounate-1.jpg')).toBe(
      '/lkhodra/images/produce/figue-taounate-1.jpg'
    )
  })

  it('works with the relative base used by the production build', () => {
    vi.stubEnv('BASE_URL', './')
    expect(assetUrl('/images/produce/x.jpg')).toBe('./images/produce/x.jpg')
  })

  it('keeps full and protocol-relative URLs unchanged', () => {
    expect(assetUrl('https://upload.wikimedia.org/a.jpg')).toBe('https://upload.wikimedia.org/a.jpg')
    expect(assetUrl('//cdn.example.org/a.jpg')).toBe('//cdn.example.org/a.jpg')
  })
})
