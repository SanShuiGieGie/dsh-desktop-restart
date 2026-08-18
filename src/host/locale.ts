import type { DesktopLocale } from './types.js'

export type DesktopRestartTrayLabelKey = 'restart'

const labels: Record<DesktopLocale, Record<DesktopRestartTrayLabelKey, () => string>> = {
  en: {
    restart: () => 'Restart DSH Desktop…',
  },
  zh: {
    restart: () => '重启 DSH Desktop…',
  },
}

/** Map Electron or settings locale tags onto the tray copy we ship. */
export function normalizeDesktopLocale(locale: string | undefined): DesktopLocale {
  if (locale === 'zh' || (locale !== undefined && /^zh(?:[-_]|$)/i.test(locale))) return 'zh'
  return 'en'
}

export function desktopRestartTrayLabel(locale: string | undefined, key: DesktopRestartTrayLabelKey): string {
  const bucket = labels[normalizeDesktopLocale(locale)]
  return bucket[key]()
}
