import { Router } from 'express';
import { createReport, getReportsByVendor } from '../controllers/reports.controller';
import { authenticate } from '../middleware/auth';

const router = Router();
router.post('/', authenticate, createReport);
router.get('/vendor/:id', getReportsByVendor);

export default router;
