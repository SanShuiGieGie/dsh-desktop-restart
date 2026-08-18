import type { Context } from '@deepseek-ai/cordis'
import { desktopRestartTrayLabel, normalizeDesktopLocale } from './locale.js'
import type { DesktopRestartRuntime } from './types.js'

async function requestDesktopRestart(ctx: Context): Promise<void> {
  const runtime = ctx.get('desktopRuntime') as DesktopRestartRuntime | undefined
  if (runtime === undefined) {
    throw new Error('restart requires DSH Desktop')
  }
  await runtime.requestRestart()
}

/** Register the native tray restart command for one Host generation. */
export function registerRestartTray(ctx: Context, runtime: DesktopRestartRuntime): () => void {
  let restarting = false
  const registration = runtime.registerTrayItem({
    group: 'tools',
    order: 30,
    label: () => desktopRestartTrayLabel(normalizeDesktopLocale(runtime.locale as string | undefined), 'restart'),
    enabled: () => !restarting,
    invoke: () => {
      if (restarting) return
      restarting = true
      registration.refresh()
      void requestDesktopRestart(ctx).catch((cause: unknown) => {
        ctx.logger.error('dsh-desktop-restart: failed to restart from tray')
        ctx.logger.error(cause)
      }).finally(() => {
        restarting = false
        registration.refresh()
      })
    },
  })
  return () => { registration.dispose() }
}
