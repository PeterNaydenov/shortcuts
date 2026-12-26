export type PluginAPI = import('../../types.js').PluginAPI;
export type SetupPlugin = import('../../types.js').SetupPlugin;
/** @typedef {import('../../types.js').PluginAPI} PluginAPI */
/** @typedef {import('../../types.js').SetupPlugin} SetupPlugin */
/**
 * @function pluginForm
 * @description Plugin for form element shortcuts
 * @param {SetupPlugin} setupPlugin - Plugin setup function from the library
 * @param {Record<string, any>} [options={}] - Not used. Set form options with 'form:setup'
 * @returns {PluginAPI} Plugin API
 */
declare function pluginForm(setupPlugin: SetupPlugin, options?: Record<string, any>): PluginAPI;
export default pluginForm;
