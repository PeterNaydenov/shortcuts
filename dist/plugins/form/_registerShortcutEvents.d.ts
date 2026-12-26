/**
 * @function _registerShortcutEvents
 * @description Register form shortcut events and handle setup
 * @param {Object} dependencies - Dependencies object containing regex, _defaults, ev
 * @param {Object} pluginState - Plugin state containing currentContext, shortcuts, callbacks, etc.
 * @returns {number|false} - Number of registered shortcuts or false if no actions
 */
declare function _registerShortcutEvents(dependencies: any, pluginState: any): number | false;
export default _registerShortcutEvents;
