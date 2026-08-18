import { registerRestartTray } from './host/tray.js';
export const name = 'desktop-restart';
function readDesktopRuntime(ctx) {
    return ctx.get('desktopRuntime');
}
export function apply(ctx) {
    ctx.effect(() => {
        let disposeTray;
        const mountTray = (runtime) => {
            disposeTray?.();
            disposeTray = registerRestartTray(ctx, runtime);
        };
        const runtime = readDesktopRuntime(ctx);
        if (runtime !== undefined)
            mountTray(runtime);
        const stopWatching = ctx.on('internal/service', (name) => {
            if (name !== 'desktopRuntime')
                return;
            const next = readDesktopRuntime(ctx);
            if (next !== undefined)
                mountTray(next);
        });
        return () => {
            stopWatching();
            disposeTray?.();
        };
    }, 'dsh-desktop-restart: tray');
}
export { registerRestartTray } from './host/tray.js';
