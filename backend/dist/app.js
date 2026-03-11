"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
require("dotenv/config");
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const helmet_1 = __importDefault(require("helmet"));
const compression_1 = __importDefault(require("compression"));
const morgan_1 = __importDefault(require("morgan"));
const express_rate_limit_1 = __importDefault(require("express-rate-limit"));
const path_1 = __importDefault(require("path"));
const auth_routes_1 = __importDefault(require("./routes/auth.routes"));
const vendorRoutes_1 = __importDefault(require("./routes/vendorRoutes"));
const dishes_routes_1 = __importDefault(require("./routes/dishes.routes"));
const tests_routes_1 = __importDefault(require("./routes/tests.routes"));
const reports_routes_1 = __importDefault(require("./routes/reports.routes"));
const map_routes_1 = __importDefault(require("./routes/map.routes"));
const errorHandler_1 = require("./middleware/errorHandler");
const prisma_1 = require("./utils/prisma");
const app = (0, express_1.default)();
// Security
app.use((0, helmet_1.default)({ crossOriginResourcePolicy: { policy: 'cross-origin' } }));
app.use((0, cors_1.default)({
    origin: (origin, cb) => {
        const allowed = (process.env.CORS_ORIGIN || 'http://localhost:5173')
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean);
        if (!origin)
            return cb(null, true); // allow curl/postman
        if (allowed.includes(origin))
            return cb(null, true);
        return cb(new Error('Not allowed by CORS'));
    },
    credentials: true,
}));
// Rate limiting
app.use('/api', (0, express_rate_limit_1.default)({
    windowMs: 15 * 60 * 1000,
    max: 300,
    standardHeaders: true,
    legacyHeaders: false,
}));
// Body parsing
app.use(express_1.default.json({ limit: '10mb' }));
app.use(express_1.default.urlencoded({ extended: true, limit: '10mb' }));
app.use((0, compression_1.default)());
// Logging
if (process.env.NODE_ENV !== 'test') {
    app.use((0, morgan_1.default)('dev', {
        skip: (req) => req.path === '/favicon.ico',
    }));
}
// Static uploads
app.use('/uploads', express_1.default.static(path_1.default.resolve(process.env.UPLOAD_DIR || './uploads')));
// Root + basic noise reduction
app.get('/', (_req, res) => res.json({ status: 'MyFoodStat API running' }));
app.get('/favicon.ico', (_req, res) => res.status(204).end());
// Health check
app.get('/health', async (_req, res) => {
    try {
        await prisma_1.prisma.$queryRaw `SELECT 1`;
        return res.json({ status: 'ok', service: 'myfoodstat-api', database: 'connected' });
    }
    catch {
        return res.status(503).json({ status: 'ok', service: 'myfoodstat-api', database: 'disconnected' });
    }
});
// Routes
app.use('/api/auth', auth_routes_1.default);
app.use('/api/vendors', vendorRoutes_1.default);
app.use('/api/dishes', dishes_routes_1.default);
app.use('/api/tests', tests_routes_1.default);
app.use('/api/reports', reports_routes_1.default);
app.use('/api/map', map_routes_1.default);
// Error handling
app.use(errorHandler_1.notFoundHandler);
app.use(errorHandler_1.errorHandler);
exports.default = app;
//# sourceMappingURL=app.js.map