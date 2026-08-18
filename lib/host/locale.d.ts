import type { DesktopLocale } from './types.js';
export type DesktopRestartTrayLabelKey = 'restart';
/** Map Electron or settings locale tags onto the tray copy we ship. */
export declare function normalizeDesktopLocale(locale: string | undefined): DesktopLocale;
export declare function desktopRestartTrayLabel(locale: string | undefined, key: DesktopRestartTrayLabelKey): string;
