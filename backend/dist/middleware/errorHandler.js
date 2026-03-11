"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorHandler = errorHandler;
exports.notFoundHandler = notFoundHandler;
function errorHandler(err, _req, res, _next) {
    console.error('[ErrorHandler]', err);
    res.status(500).json({ error: 'Internal Server Error' });
}
function notFoundHandler(_req, res) {
    res.status(404).json({ success: false, error: 'Route not found' });
}
//# sourceMappingURL=errorHandler.js.map