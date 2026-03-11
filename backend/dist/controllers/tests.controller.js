"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createTest = createTest;
exports.getTestsByDish = getTestsByDish;
const prisma_1 = __importDefault(require("../utils/prisma"));
const response_1 = require("../utils/response");
async function createTest(req, res) {
    try {
        const { dishId, testType, result, notes } = req.body;
        if (!dishId || !testType)
            return (0, response_1.error)(res, 'dishId and testType are required');
        const dish = await prisma_1.default.dish.findUnique({ where: { id: dishId } });
        if (!dish)
            return (0, response_1.notFound)(res, 'Dish');
        const test = await prisma_1.default.foodTest.create({
            data: {
                dishId,
                testType,
                result: result || 'PENDING',
                notes,
                userId: req.user.userId,
                evidenceImage: req.file?.path,
            },
            include: {
                dish: { select: { name: true } },
                user: { select: { username: true } },
            },
        });
        // Update vendor transparency score
        await recalculateTransparencyScore(dish.vendorId);
        return (0, response_1.created)(res, test);
    }
    catch (err) {
        return (0, response_1.serverError)(res, err);
    }
}
async function getTestsByDish(req, res) {
    try {
        const { dishId } = req.params;
        const tests = await prisma_1.default.foodTest.findMany({
            where: { dishId },
            orderBy: { createdAt: 'desc' },
            include: { user: { select: { username: true } } },
        });
        return (0, response_1.success)(res, tests);
    }
    catch (err) {
        return (0, response_1.serverError)(res, err);
    }
}
async function recalculateTransparencyScore(vendorId) {
    const tests = await prisma_1.default.foodTest.findMany({
        where: { dish: { vendorId } },
    });
    if (tests.length === 0)
        return;
    const passed = tests.filter((t) => t.result === 'PASS').length;
    const score = (passed / tests.length) * 100;
    await prisma_1.default.vendor.update({
        where: { id: vendorId },
        data: { transparencyScore: parseFloat(score.toFixed(2)) },
    });
}
//# sourceMappingURL=tests.controller.js.map