import { Router } from 'express';
import {
  getBiasMetrics,
  getUserBiasAnalysis,
  analyzeBiasFor,
} from '../controllers/biasController.js';
import { optionalAuth } from '../middleware/auth.js';

const router = Router();

/**
 * @route GET /api/bias/metrics
 * @description Get system-wide bias metrics
 */
router.get('/metrics', getBiasMetrics);

/**
 * @route GET /api/bias/analysis/:userId
 * @description Get bias analysis history for a user
 */
router.get('/analysis/:userId', getUserBiasAnalysis);

/**
 * @route POST /api/bias/analyze
 * @description Analyze bias for a specific category and user
 * @body { userId, category }
 */
router.post('/analyze', optionalAuth, analyzeBiasFor);

export default router;
