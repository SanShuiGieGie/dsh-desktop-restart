const labels = {
    en: {
        restart: () => 'Restart DSH Desktop…',
    },
    zh: {
        restart: () => '重启 DSH Desktop…',
    },
};
/** Map Electron or settings locale tags onto the tray copy we ship. */
export function normalizeDesktopLocale(locale) {
    if (locale === 'zh' || (locale !== undefined && /^zh(?:[-_]|$)/i.test(locale)))
        return 'zh';
    return 'en';
}
export function desktopRestartTrayLabel(locale, key) {
    const bucket = labels[normalizeDesktopLocale(locale)];
    return bucket[key]();
}
