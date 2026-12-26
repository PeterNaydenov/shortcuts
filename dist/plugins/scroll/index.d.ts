export type PluginAPI = import('../../types.js').PluginAPI;
export type SetupPlugin = import('../../types.js').SetupPlugin;
/** @typedef {import('../../types.js').PluginAPI} PluginAPI */
/** @typedef {import('../../types.js').SetupPlugin} SetupPlugin */
/**
 * @function pluginScroll
 * @description Plugin for scroll event shortcuts
 * @param {SetupPlugin} setupPlugin - Plugin setup function from the library
 * @param {Object} [options={}] - Plugin options
 * @param {number} [options.scrollWait=50] - Delay between scroll events in ms
 * @param {number} [options.endScrollWait=400] - Delay when scroll was stopped in ms
 * @param {number} [options.minSpace=40] - Minimum distance between scroll events in px
 * @returns {PluginAPI} Plugin API
 */
declare function pluginScroll(setupPlugin: SetupPlugin, options?: {
    scrollWait?: number;
    endScrollWait?: number;
    minSpace?: number;
}): PluginAPI;
export default pluginScroll;
