import { Response } from 'express';
import { User, IUser } from '../models/User.js';
import { AuthRequest } from '../middleware/auth.js';
import {
  calculateCreditScore,
  getFeatureWeights,
  initializeDefaultFeatures,
} from '../utils/scoreCalculator.js';
import { calculateBiasMetrics } from '../utils/biasAnalysis.js';
import { DataFeature } from '../types/index.js';

export const getUserProfile = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }

    const user = await User.findOne({ email: req.user.email });

    if (!user) {
      res.status(404).json({ error: 'User not found' });
      return;
    }

    res.json({
      id: user._id,
      email: user.email,
      name: user.name,
      features: user.features,
      creditScore: user.creditScore,
      biasMetrics: user.biasMetrics,
      consent: user.consent,
      createdAt: user.createdAt,
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch user profile' });
  }
};

export const updateFeatures = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }

    const { features } = req.body as { features: DataFeature[] };

    if (!Array.isArray(features)) {
      res.status(400).json({ error: 'Features must be an array' });
      return;
    }

    const user = await User.findOne({ email: req.user.email });

    if (!user) {
      res.status(404).json({ error: 'User not found' });
      return;
    }

    // Update features
    user.features = features;

    // Recalculate credit score
    user.creditScore = calculateCreditScore(features);

    // Recalculate bias metrics
    user.biasMetrics = calculateBiasMetrics();

    await user.save();

    res.json({
      message: 'Features updated successfully',
      features: user.features,
      creditScore: user.creditScore,
      biasMetrics: user.biasMetrics,
    });
  } catch (error) {
    console.error('Error updating features:', error);
    res.status(500).json({ error: 'Failed to update features' });
  }
};

export const getFeatureWeightsEndpoint = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }

    const user = await User.findOne({ email: req.user.email });

    if (!user) {
      res.status(404).json({ error: 'User not found' });
      return;
    }

    const weights = getFeatureWeights(user.features);

    res.json({ weights });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch feature weights' });
  }
};

export const updateConsent = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }

    const { consent } = req.body;

    const user = await User.findOne({ email: req.user.email });

    if (!user) {
      res.status(404).json({ error: 'User not found' });
      return;
    }

    user.consent = {
      ...user.consent,
      ...consent,
      lastUpdated: new Date(),
    };

    await user.save();

    res.json({
      message: 'Consent settings updated',
      consent: user.consent,
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update consent settings' });
  }
};
