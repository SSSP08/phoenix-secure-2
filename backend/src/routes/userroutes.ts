import { Router } from 'express';
import {
  getUserProfile,
  updateFeatures,
  getFeatureWeightsEndpoint,
  updateConsent,
} from '../controllers/userController.js';
import { authMiddleware } from '../middleware/auth.js';

const router = Router();

/**
 * @route GET /api/user/profile
 * @description Get user profile with all data
 * @auth required
 */
router.get('/profile', authMiddleware, getUserProfile);

/**
 * @route PUT /api/user/features
 * @description Update user features and recalculate scores
 * @auth required
 * @body { features: DataFeature[] }
 */
router.put('/features', authMiddleware, updateFeatures);

/**
 * @route GET /api/user/feature-weights
 * @description Get feature weights contribution
 * @auth required
 */
router.get('/feature-weights', authMiddleware, getFeatureWeightsEndpoint);

/**
 * @route PUT /api/user/consent
 * @description Update user consent settings
 * @auth required
 * @body { consent: ConsentSettings }
 */
router.put('/consent', authMiddleware, updateConsent);

export default router;
