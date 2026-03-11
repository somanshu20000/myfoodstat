"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.success = success;
exports.created = created;
exports.error = error;
exports.notFound = notFound;
exports.unauthorized = unauthorized;
exports.forbidden = forbidden;
exports.serverError = serverError;
function success(res, data, statusCode = 200) {
    return res.status(statusCode).json({ success: true, data });
}
function created(res, data) {
    return success(res, data, 201);
}
function error(res, message, statusCode = 400, details) {
    return res.status(statusCode).json({ success: false, error: message, details });
}
function notFound(res, resource = 'Resource') {
    return error(res, `${resource} not found`, 404);
}
function unauthorized(res, message = 'Unauthorized') {
    return error(res, message, 401);
}
function forbidden(res, message = 'Forbidden') {
    return error(res, message, 403);
}
function serverError(res, err) {
    console.error('[Server Error]', err);
    return error(res, 'Internal server error', 500);
}
//# sourceMappingURL=response.js.map