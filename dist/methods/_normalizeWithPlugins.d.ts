/**
 * @function _normalizeWithPlugins
 * @description Function used by plugins during the enable process to normalize the existing and related to the plugin shortcut names.
 * @param {import('../types.js').LibDependencies} dependencies - Dependencies object containing inAPI
 * @param {import('../types.js').LibState} state - State object containing shortcuts
 * @returns {function} - Returns a function that takes a normalize function
 */
declare function _normalizeWithPlugins(dependencies: import('../types.js').LibDependencies, state: import('../types.js').LibState): Function;
export default _normalizeWithPlugins;
