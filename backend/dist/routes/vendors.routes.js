"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const vendors_controller_1 = require("../controllers/vendors.controller");
const auth_1 = require("../middleware/auth");
const router = (0, express_1.Router)();
router.get('/', vendors_controller_1.getVendors);
router.get('/nearby', vendors_controller_1.getNearbyVendors);
router.get('/:id', vendors_controller_1.getVendorById);
router.post('/', auth_1.authenticate, vendors_controller_1.createVendor);
router.get('/:id/dashboard', auth_1.authenticate, vendors_controller_1.getVendorDashboard);
exports.default = router;
//# sourceMappingURL=vendors.routes.js.map