/**
 * @function _registerShortcutEvents
 * @description Register keyboard shortcut events and handle setup
 * @param {Object} dependencies - Dependencies object containing regex
 * @param {Object} pluginState - Plugin state containing currentContext, shortcuts
 * @returns {number} - Number of registered shortcuts
 */
declare function _registerShortcutEvents(dependencies: any, pluginState: any): number;
export default _registerShortcutEvents;
