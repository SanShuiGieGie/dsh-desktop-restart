import { describe, expect, it } from 'vitest'

describe('restart tray labels', () => {
  it('provides zh and en labels', async () => {
    const { desktopRestartTrayLabel } = await import('../src/host/locale.js')
    expect(desktopRestartTrayLabel('en', 'restart')).toBe('Restart DSH Desktop…')
    expect(desktopRestartTrayLabel('zh', 'restart')).toBe('重启 DSH Desktop…')
  })

  it('falls back to English for unknown locale tags', async () => {
    const { desktopRestartTrayLabel, normalizeDesktopLocale } = await import('../src/host/locale.js')
    expect(normalizeDesktopLocale(undefined)).toBe('en')
    expect(normalizeDesktopLocale('zh-CN')).toBe('zh')
    expect(desktopRestartTrayLabel(undefined, 'restart')).toBe('Restart DSH Desktop…')
  })
})
