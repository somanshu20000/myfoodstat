import { Router } from 'express';
import { getMapVendors, getMapReports } from '../controllers/map.controller';

const router = Router();
router.get('/vendors', getMapVendors);
router.get('/reports', getMapReports);

export default router;
