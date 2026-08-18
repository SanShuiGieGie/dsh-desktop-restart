/** Locale identifiers shared by the Web client and native desktop tray. */
export type DesktopLocale = 'zh' | 'en';
/** One effect-scoped command contributed to the native tray menu. */
export interface DesktopTrayItem {
    /** Menu section used for deterministic ordering and separators. */
    group: 'tools' | 'profiles' | 'status';
    /** Relative position inside the selected group. */
    order: number;
    /** Resolve the current user-visible label when the menu is rebuilt. */
    label(): string;
    /** Resolve whether the command can currently be invoked. */
    enabled?(): boolean;
    /** Run the command without blocking the Electron menu callback. */
    invoke(): void | Promise<void>;
}
/** Lifecycle handle returned for one tray contribution. */
export interface DesktopTrayItemRegistration {
    /** Rebuild the menu after the contribution's observable state changes. */
    refresh(): void;
    /** Remove the contribution. Repeated disposal has no effect. */
    dispose(): void;
}
/** Electron bootstrap capability used by the restart plugin. */
export interface DesktopRestartRuntime {
    /** Locale currently used for native tray contributions. */
    readonly locale: DesktopLocale;
    /** Request orderly Cordis teardown followed by an Electron relaunch. */
    requestRestart(): Promise<void>;
    /** Contribute one command to the native tray for the current Cordis lifetime. */
    registerTrayItem(item: DesktopTrayItem): DesktopTrayItemRegistration;
}
declare module '@deepseek-ai/cordis' {
    interface Context {
        /** Electron adapter provided by the DSH Desktop launcher. */
        desktopRuntime: DesktopRestartRuntime;
    }
}
