/**
 * @function listShortcuts
 * @description List shortcuts in all contexts or in a specific context
 * @param {import('../types.js').LibDependencies} dependencies - Library dependencies
 * @param {import('../types.js').LibState} state - State object containing shortcuts
 * @returns {function} - Returns a function that lists shortcuts
 */
declare function listShortcuts(dependencies: import('../types.js').LibDependencies, state: import('../types.js').LibState): Function;
export default listShortcuts;
