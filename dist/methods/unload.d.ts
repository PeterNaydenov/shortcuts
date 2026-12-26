/**
 * @function unload
 * @description Unload a non-active context with shortcuts
 * @param {import('../types.js').LibDependencies} dependencies - Dependencies object containing ev
 * @param {import('../types.js').LibState} state - State object containing currentContext, shortcuts, ERROR_EVENT_NAME
 * @returns {function} - Returns a function that unloads contexts
 */
declare function unload(dependencies: import('../types.js').LibDependencies, state: import('../types.js').LibState): Function;
export default unload;
