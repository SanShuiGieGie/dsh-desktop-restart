import type { Context } from '@deepseek-ai/cordis';
export declare const name = "desktop-restart";
export declare function apply(ctx: Context): void;
export { registerRestartTray } from './host/tray.js';
