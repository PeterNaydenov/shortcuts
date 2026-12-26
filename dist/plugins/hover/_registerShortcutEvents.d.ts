/**
 * @function _registerShortcutEvents
 * @description Register hover shortcut events and handle setup
 * @param {Object} dependencies - Dependencies object containing regex, _defaults, ev
 * @param {Object} pluginState - Plugin state containing currentContext, shortcuts, ERROR_EVENT_NAME
 * @returns {number} - Number of registered shortcuts
 */
declare function _registerShortcutEvents(dependencies: any, pluginState: any): number;
export default _registerShortcutEvents;
