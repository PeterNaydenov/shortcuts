/**
 * @function load
 * @description Load a context with shortcuts object
 * @param {import('../types.js').LibDependencies} dependencies - Dependencies object containing API with changeContext and getContext
 * @param {import('../types.js').LibState} state - State object containing shortcuts and plugins
 * @returns {function} - Returns a function that loads shortcuts
 */
declare function load(dependencies: import('../types.js').LibDependencies, state: import('../types.js').LibState): Function;
export default load;
