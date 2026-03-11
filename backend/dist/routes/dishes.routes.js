"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const dishes_controller_1 = require("../controllers/dishes.controller");
const auth_1 = require("../middleware/auth");
const router = (0, express_1.Router)();
router.get('/', dishes_controller_1.getDishes);
router.get('/:id', dishes_controller_1.getDishById);
router.post('/', auth_1.authenticate, dishes_controller_1.createDish);
router.post('/estimate-nutrition', dishes_controller_1.estimateNutrition);
exports.default = router;
//# sourceMappingURL=dishes.routes.js.map