export type PluginAPI = import('../../types.js').PluginAPI;
export type SetupPlugin = import('../../types.js').SetupPlugin;
/** @typedef {import('../../types.js').PluginAPI} PluginAPI */
/** @typedef {import('../../types.js').SetupPlugin} SetupPlugin */
/**
 * @function pluginHover
 * @description Plugin for mouse hover shortcuts
 * @param {SetupPlugin} setupPlugin - Plugin setup function from the library
 * @param {Object} [options={}] - Plugin options
 * @param {string[]} [options.hoverTarget=['data-hover']] - Array of attribute names for hover targets
 * @param {number} [options.wait=320] - Time to wait for hover sequence in ms
 * @returns {PluginAPI} Plugin API
 */
declare function pluginHover(setupPlugin: SetupPlugin, options?: {
    hoverTarget?: string[];
    wait?: number;
}): PluginAPI;
export default pluginHover;
