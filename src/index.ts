import type { Context } from '@deepseek-ai/cordis'
import { registerRestartTray } from './host/tray.js'
import type { DesktopRestartRuntime } from './host/types.js'

export const name = 'desktop-restart'

function readDesktopRuntime(ctx: Context): DesktopRestartRuntime | undefined {
  return ctx.get('desktopRuntime') as DesktopRestartRuntime | undefined
}

export function apply(ctx: Context): void {
  ctx.effect(() => {
    let disposeTray: (() => void) | undefined

    const mountTray = (runtime: DesktopRestartRuntime): void => {
      disposeTray?.()
      disposeTray = registerRestartTray(ctx, runtime)
    }

    const runtime = readDesktopRuntime(ctx)
    if (runtime !== undefined) mountTray(runtime)

    const stopWatching = ctx.on('internal/service', (name) => {
      if (name !== 'desktopRuntime') return
      const next = readDesktopRuntime(ctx)
      if (next !== undefined) mountTray(next)
    })

    return () => {
      stopWatching()
      disposeTray?.()
    }
  }, 'dsh-desktop-restart: tray')
}

export { registerRestartTray } from './host/tray.js'
