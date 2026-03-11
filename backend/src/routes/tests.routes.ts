import { Router } from 'express';
import { createTest, getTestsByDish } from '../controllers/tests.controller';
import { authenticate } from '../middleware/auth';
import multer from 'multer';
import path from 'path';

const upload = multer({
  dest: process.env.UPLOAD_DIR || './uploads',
  limits: { fileSize: parseInt(process.env.MAX_FILE_SIZE || '5242880') },
  fileFilter: (_req, file, cb) => {
    const allowed = /jpeg|jpg|png|webp/;
    const ext = allowed.test(path.extname(file.originalname).toLowerCase());
    const mime = allowed.test(file.mimetype);
    cb(null, ext && mime);
  },
});

const router = Router();
router.post('/', authenticate, upload.single('evidenceImage'), createTest);
router.get('/:dishId', getTestsByDish);

export default router;
