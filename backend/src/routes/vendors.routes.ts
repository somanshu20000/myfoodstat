import { Router } from 'express';
import {
  getVendors,
  getVendorById,
  createVendor,
  getNearbyVendors,
  getVendorDashboard,
} from '../controllers/vendors.controller';
import { authenticate } from '../middleware/auth';

const router = Router();

router.get('/', getVendors);
router.get('/nearby', getNearbyVendors);
router.get('/:id', getVendorById);
router.post('/', authenticate, createVendor);
router.get('/:id/dashboard', authenticate, getVendorDashboard);

export default router;
