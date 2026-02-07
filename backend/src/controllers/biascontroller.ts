import { Request, Response } from 'express';
import { User } from '../models/User.js';
import { BiasAnalysis } from '../models/BiasAnalysis.js';
import { calculateBiasMetrics, analyzeBiasConcern } from '../utils/biasAnalysis.js';

export const getBiasMetrics = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const metrics = calculateBiasMetrics();
    res.json({ metrics });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch bias metrics' });
  }
};

export const getUserBiasAnalysis = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { userId } = req.params;

    const analyses = await BiasAnalysis.find({ userId }).sort({
      createdAt: -1,
    });

    res.json({ analyses });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch bias analysis' });
  }
};

export const analyzeBiasFor = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { userId, category } = req.body;

    if (!userId || !category) {
      res
        .status(400)
        .json({ error: 'userId and category are required' });
      return;
    }

    const metrics = calculateBiasMetrics();
    const metric = metrics.find((m) => m.category === category);

    if (!metric) {
      res.status(404).json({ error: 'Category not found' });
      return;
    }

    const disparity = metric.disparity;
    const { status, recommendation } = analyzeBiasConcern(disparity);

    const analysis = new BiasAnalysis({
      userId,
      category,
      groupA: metric.groupA,
      groupB: metric.groupB,
      disparity,
      status,
      recommendation,
    });

    await analysis.save();

    res.json({
      message: 'Bias analysis created',
      analysis,
    });
  } catch (error) {
    console.error('Error analyzing bias:', error);
    res.status(500).json({ error: 'Failed to analyze bias' });
  }
};
