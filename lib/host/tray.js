import { desktopRestartTrayLabel, normalizeDesktopLocale } from './locale.js';
async function requestDesktopRestart(ctx) {
    const runtime = ctx.get('desktopRuntime');
    if (runtime === undefined) {
        throw new Error('restart requires DSH Desktop');
    }
    await runtime.requestRestart();
}
/** Register the native tray restart command for one Host generation. */
export function registerRestartTray(ctx, runtime) {
    let restarting = false;
    const registration = runtime.registerTrayItem({
        group: 'tools',
        order: 30,
        label: () => desktopRestartTrayLabel(normalizeDesktopLocale(runtime.locale), 'restart'),
        enabled: () => !restarting,
        invoke: () => {
            if (restarting)
                return;
            restarting = true;
            registration.refresh();
            void requestDesktopRestart(ctx).catch((cause) => {
                ctx.logger.error('dsh-desktop-restart: failed to restart from tray');
                ctx.logger.error(cause);
            }).finally(() => {
                restarting = false;
                registration.refresh();
            });
        },
    });
    return () => { registration.dispose(); };
}
