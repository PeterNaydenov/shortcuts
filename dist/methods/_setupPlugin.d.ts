/**
 * @function _setupPlugin
 * @description Setup a plugin with provided settings and dependencies
 * @param {import('../types.js').LibDependencies} dependencies - Dependencies object containing ev, extra, inAPI, API
 * @param {import('../types.js').LibState} state - State object containing currentContext, shortcuts, exposeShortcut, ERROR_EVENT_NAME
 * @returns {import('../types.js').SetupPlugin} - Returns a function that takes plugin settings and returns plugin API
 */
declare function _setupPlugin(dependencies: import('../types.js').LibDependencies, state: import('../types.js').LibState): import('../types.js').SetupPlugin;
export default _setupPlugin;
