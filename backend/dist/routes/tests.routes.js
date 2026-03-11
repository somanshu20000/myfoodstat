"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const tests_controller_1 = require("../controllers/tests.controller");
const auth_1 = require("../middleware/auth");
const multer_1 = __importDefault(require("multer"));
const path_1 = __importDefault(require("path"));
const upload = (0, multer_1.default)({
    dest: process.env.UPLOAD_DIR || './uploads',
    limits: { fileSize: parseInt(process.env.MAX_FILE_SIZE || '5242880') },
    fileFilter: (_req, file, cb) => {
        const allowed = /jpeg|jpg|png|webp/;
        const ext = allowed.test(path_1.default.extname(file.originalname).toLowerCase());
        const mime = allowed.test(file.mimetype);
        cb(null, ext && mime);
    },
});
const router = (0, express_1.Router)();
router.post('/', auth_1.authenticate, upload.single('evidenceImage'), tests_controller_1.createTest);
router.get('/:dishId', tests_controller_1.getTestsByDish);
exports.default = router;
//# sourceMappingURL=tests.routes.js.map