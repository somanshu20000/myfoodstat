"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.register = register;
exports.login = login;
exports.getMe = getMe;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const prisma_1 = __importDefault(require("../utils/prisma"));
const jwt_1 = require("../utils/jwt");
const response_1 = require("../utils/response");
async function register(req, res) {
    try {
        const { email, username, password } = req.body;
        if (!email || !username || !password) {
            return (0, response_1.error)(res, 'Email, username and password are required');
        }
        const existing = await prisma_1.default.user.findFirst({
            where: { OR: [{ email }, { username }] },
        });
        if (existing) {
            return (0, response_1.error)(res, 'Email or username already taken');
        }
        const passwordHash = await bcryptjs_1.default.hash(password, 12);
        const user = await prisma_1.default.user.create({
            data: { email, username, passwordHash },
            select: { id: true, email: true, username: true, role: true, createdAt: true },
        });
        const token = (0, jwt_1.signToken)({ userId: user.id, email: user.email, role: user.role });
        return (0, response_1.created)(res, { user, token });
    }
    catch (err) {
        return (0, response_1.serverError)(res, err);
    }
}
async function login(req, res) {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return (0, response_1.error)(res, 'Email and password are required');
        }
        const user = await prisma_1.default.user.findUnique({ where: { email } });
        if (!user) {
            return (0, response_1.error)(res, 'Invalid credentials', 401);
        }
        const valid = await bcryptjs_1.default.compare(password, user.passwordHash);
        if (!valid) {
            return (0, response_1.error)(res, 'Invalid credentials', 401);
        }
        const token = (0, jwt_1.signToken)({ userId: user.id, email: user.email, role: user.role });
        return (0, response_1.success)(res, {
            user: { id: user.id, email: user.email, username: user.username, role: user.role },
            token,
        });
    }
    catch (err) {
        return (0, response_1.serverError)(res, err);
    }
}
async function getMe(req, res) {
    try {
        const user = await prisma_1.default.user.findUnique({
            where: { id: req.user.userId },
            select: { id: true, email: true, username: true, role: true, createdAt: true },
        });
        if (!user)
            return (0, response_1.error)(res, 'User not found', 404);
        return (0, response_1.success)(res, user);
    }
    catch (err) {
        return (0, response_1.serverError)(res, err);
    }
}
//# sourceMappingURL=auth.controller.js.map