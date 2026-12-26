export type PluginAPI = import('../../types.js').PluginAPI;
export type SetupPlugin = import('../../types.js').SetupPlugin;
/** @typedef {import('../../types.js').PluginAPI} PluginAPI */
/** @typedef {import('../../types.js').SetupPlugin} SetupPlugin */
/**
 * @function pluginKey
 * @description Plugin for keyboard shortcuts
 * @param {SetupPlugin} setupPlugin - Plugin setup function from the library
 * @param {Object} [options={}] - Plugin options
 * @param {number} [options.keyWait=480] - Time to wait for key sequence in ms
 * @param {(data: import('../../types.js').KeyStreamData) => void} [options.streamKeys] - Function called on every key press. 'key:setup' can override it for a context
 * @returns {PluginAPI} Plugin API
 */
declare function pluginKey(setupPlugin: SetupPlugin, options?: {
    keyWait?: number;
    streamKeys?: (data: import('../../types.js').KeyStreamData) => void;
}): PluginAPI;
export default pluginKey;
