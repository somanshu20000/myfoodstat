"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authenticate = authenticate;
exports.optionalAuth = optionalAuth;
exports.requireRole = requireRole;
const jwt_1 = require("../utils/jwt");
const response_1 = require("../utils/response");
function authenticate(req, res, next) {
    const authHeader = req.headers.authorization;
    if (!authHeader?.startsWith('Bearer ')) {
        return (0, response_1.unauthorized)(res);
    }
    const token = authHeader.slice(7);
    try {
        req.user = (0, jwt_1.verifyToken)(token);
        next();
    }
    catch {
        return (0, response_1.unauthorized)(res, 'Invalid or expired token');
    }
}
function optionalAuth(req, _res, next) {
    const authHeader = req.headers.authorization;
    if (authHeader?.startsWith('Bearer ')) {
        try {
            req.user = (0, jwt_1.verifyToken)(authHeader.slice(7));
        }
        catch {
            // ignore
        }
    }
    next();
}
function requireRole(...roles) {
    return (req, res, next) => {
        if (!req.user || !roles.includes(req.user.role)) {
            return (0, response_1.unauthorized)(res, 'Insufficient permissions');
        }
        next();
    };
}
//# sourceMappingURL=auth.js.map