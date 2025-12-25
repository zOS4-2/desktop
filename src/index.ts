/**
 * @z-os/desktop - zOS Desktop Environment
 *
 * A macOS-like web operating system built with React.
 */

// Main Desktop
export { default as ZDesktop } from './components/ZDesktop';

// Lazy Windows
export * from './components/LazyWindows';

// Contexts
export { DockProvider, useDock } from './contexts/DockContext';
export { DesktopSettingsProvider } from './contexts/DesktopSettingsContext';

// Config
export * from './config/links';
export * from './config/social';

// Lib
export { cn } from './lib/utils';
export { logger } from './lib/logger';
