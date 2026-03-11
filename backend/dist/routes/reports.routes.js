"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const reports_controller_1 = require("../controllers/reports.controller");
const auth_1 = require("../middleware/auth");
const router = (0, express_1.Router)();
router.post('/', auth_1.authenticate, reports_controller_1.createReport);
router.get('/vendor/:id', reports_controller_1.getReportsByVendor);
exports.default = router;
//# sourceMappingURL=reports.routes.js.map