/**
 * @function _listenDOM
 * @description Set up DOM event listeners for hover events
 * @param {Object} dependencies - Dependencies object containing ev, _findTarget, resetState, extra
 * @param {Object} state - Plugin state containing listenOptions and currentContext
 * @returns {import('../../types.js').PluginListener} - Object containing start and stop methods
 */
declare function _listenDOM(dependencies: any, state: any): import('../../types.js').PluginListener;
export default _listenDOM;
