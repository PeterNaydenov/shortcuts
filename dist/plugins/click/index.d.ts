export type PluginAPI = import('../../types.js').PluginAPI;
export type SetupPlugin = import('../../types.js').SetupPlugin;
/** @typedef {import('../../types.js').PluginAPI} PluginAPI */
/** @typedef {import('../../types.js').SetupPlugin} SetupPlugin */
/**
 * @function pluginClick
 * @description Plugin for mouse click shortcuts
 * @param {SetupPlugin} setupPlugin - Plugin setup function from the library
 * @param {Object} [options={}] - Plugin options
 * @param {number} [options.mouseWait=320] - Time to wait for click sequence in ms
 * @param {string[]} [options.clickTarget=['data-click', 'href']] - Array of attribute names for click targets
 * @param {Function} [options.streamKeys] - Deprecated. Not used by the click plugin. Use the key plugin option
 * @returns {PluginAPI} Plugin API
 */
declare function pluginClick(setupPlugin: SetupPlugin, options?: {
    mouseWait?: number;
    clickTarget?: string[];
    streamKeys?: Function;
}): PluginAPI;
export default pluginClick;
