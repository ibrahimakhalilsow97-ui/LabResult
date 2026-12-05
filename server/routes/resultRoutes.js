import { Router } from 'express';
import { createResult, deleteResult, getResults } from '../controllers/resultController.js';
const router = Router();
router.get('/', getResults);
router.post('/', createResult);
router.delete('/:id', deleteResult);
export default router;
