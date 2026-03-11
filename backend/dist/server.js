"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
require("dotenv/config");
const app_1 = __importDefault(require("./app"));
const prisma_1 = require("./utils/prisma");
const PORT = parseInt(process.env.PORT || '3001', 10);
async function main() {
    // Test DB connection
    await prisma_1.prisma.$connect();
    console.log('[DB] PostgreSQL connected');
    const server = app_1.default.listen(PORT, () => {
        console.log(`[Server] MyFoodStat API running on http://localhost:${PORT}`);
        console.log(`[Server] Environment: ${process.env.NODE_ENV || 'development'}`);
    });
    const shutdown = async (signal) => {
        console.log(`[Server] Received ${signal}, shutting down...`);
        await new Promise((resolve) => server.close(() => resolve()));
        await prisma_1.prisma.$disconnect();
        process.exit(0);
    };
    process.on('SIGINT', () => void shutdown('SIGINT'));
    process.on('SIGTERM', () => void shutdown('SIGTERM'));
}
main().catch((err) => {
    console.error('[Server] Failed to start:', err);
    process.exit(1);
});
//# sourceMappingURL=server.js.map