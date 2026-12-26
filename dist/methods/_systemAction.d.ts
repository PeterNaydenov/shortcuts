/**
 * @function _systemAction
 * @description Call a specific plugin method.
 * @param {import('../types.js').LibDependencies} dependencies - Dependencies object containing inAPI
 * @param {import('../types.js').LibState} state - State object containing plugins array
 * @returns {function} - Returns a function that executes plugin actions
 */
declare function _systemAction(dependencies: import('../types.js').LibDependencies, state: import('../types.js').LibState): Function;
export default _systemAction;
