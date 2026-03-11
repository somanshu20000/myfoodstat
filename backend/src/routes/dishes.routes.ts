import { Router } from 'express';
import { getDishes, getDishById, createDish, estimateNutrition } from '../controllers/dishes.controller';
import { authenticate } from '../middleware/auth';

const router = Router();
router.get('/', getDishes);
router.get('/:id', getDishById);
router.post('/', authenticate, createDish);
router.post('/estimate-nutrition', estimateNutrition);

export default router;
