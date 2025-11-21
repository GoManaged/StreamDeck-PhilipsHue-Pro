const isNode = typeof process !== 'undefined';
// we return `window` here for Qt, because `WebSocket` is defined iglobally in Qt  (window.WebSocket)
// the ws module adds a `WebSocket` property to the `ws` module, so we can use later use it identically
// by calling `ws.WebSocket`
export const ws = isNode? import('ws') : window;
