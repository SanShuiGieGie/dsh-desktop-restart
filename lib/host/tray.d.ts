import type { Context } from '@deepseek-ai/cordis';
import type { DesktopRestartRuntime } from './types.js';
/** Register the native tray restart command for one Host generation. */
export declare function registerRestartTray(ctx: Context, runtime: DesktopRestartRuntime): () => void;
