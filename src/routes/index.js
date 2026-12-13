import {Router} from 'express';
import items from './itemRoutes.js';
import categories from './categoryRoutes.js';
const router=Router();
router.use('/items',items);
router.use('/categories',categories);
export default router;
