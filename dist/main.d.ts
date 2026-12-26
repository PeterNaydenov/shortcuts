export type LibDependencies = import('./types.js').LibDependencies;
export type LibState = import('./types.js').LibState;
export type ShortcutsOptions = import('./types.js').ShortcutsOptions;
export type ShortcutsAPI = import('./types.js').ShortcutsAPI;
/** @typedef {import('./types.js').LibDependencies} LibDependencies */
/** @typedef {import('./types.js').LibState} LibState */
/** @typedef {import('./types.js').ShortcutsOptions} ShortcutsOptions */
/** @typedef {import('./types.js').ShortcutsAPI} ShortcutsAPI */
/**
 * Shortcuts
 * =========
 *
 * Create shortcuts for your web application based on keyboard and mouse and DOM events.
 * Repository: https://github.com/PeterNaydenov/shortcuts
 *
 * History notes:
 * - Development was started on June 21st, 2023
 * - First version was published on August 14th, 2023
 * - Method 'emit' was added on September 30st, 2023
 * - Version 2.0.0 was published on October 16th, 2023
 * - Version 3.0.0. Plugin system. Published on March 5th, 2024
 * - Version 3.2.0. Added plugin 'form'. Published on August 15th, 2025
 */
import notice from '@peter.naydenov/notice';
import pluginKey from './plugins/key/index.js';
import pluginClick from './plugins/click/index.js';
import pluginForm from './plugins/form/index.js';
import pluginHover from './plugins/hover/index.js';
import pluginScroll from './plugins/scroll/index.js';
/**
 * @function shortcuts
 * @description Create a shortcuts instance
 * @param {ShortcutsOptions} [options={}] - Configuration options
 * @returns {ShortcutsAPI} The shortcuts API
 */
declare function main(options?: ShortcutsOptions): ShortcutsAPI;
export * from './types.js';
export { main as shortcuts, notice };
export { pluginKey, pluginClick, pluginForm, pluginHover, pluginScroll };
