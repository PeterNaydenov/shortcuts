/**
 * @function changeContext
 * @description Change current context with shortcuts belonging to it
 * @param {import('../types.js').LibDependencies} dependencies - Dependencies object containing ev
 * @param {import('../types.js').LibState} state - State object containing shortcuts, currentContext, ERROR_EVENT_NAME
 * @returns {function} - Returns a function that changes context
 */
declare function changeContext(dependencies: import('../types.js').LibDependencies, state: import('../types.js').LibState): Function;
export default changeContext;
