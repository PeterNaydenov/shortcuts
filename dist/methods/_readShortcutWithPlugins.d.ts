/**
 * @function _readShortcutWithPlugins
 * @description Searches for belonging plugin and call the plugin method to normalize the shortcut name.
 * @param {import('../types.js').LibDependencies} dependencies - Dependencies object containing inAPI
 * @param {import('../types.js').LibState} state - State object containing plugins
 * @returns {function} - Returns a function that processes shortcut names
 */
declare function _readShortcutWithPlugins(dependencies: import('../types.js').LibDependencies, state: import('../types.js').LibState): Function;
export default _readShortcutWithPlugins;
