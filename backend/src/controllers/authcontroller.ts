import { Request, Response } from 'express';
import { User } from '../models/User.js';
import { AuditLog } from '../models/AuditLog.js';
import { hashPassword, generateToken, comparePassword } from '../utils/auth.js';
import {
  initializeDefaultFeatures,
  calculateCreditScore,
} from '../utils/scoreCalculator.js';
import { calculateBiasMetrics } from '../utils/biasAnalysis.js';

export const register = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { email, name, password } = req.body;

    if (!email || !name || !password) {
      res
        .status(400)
        .json({ error: 'Email, name, and password are required' });
      return;
    }

    const existingUser = await User.findOne({ email: email.toLowerCase() });

    if (existingUser) {
      res.status(409).json({ error: 'User already exists' });
      return;
    }

    const passwordHash = await hashPassword(password);
    const defaultFeatures = initializeDefaultFeatures();
    const creditScore = calculateCreditScore(defaultFeatures);
    const biasMetrics = calculateBiasMetrics();

    const user = new User({
      email: email.toLowerCase(),
      name,
      passwordHash,
      features: defaultFeatures,
      creditScore,
      biasMetrics,
      consent: {
        billPaymentTracking: true,
        deviceReputation: true,
        appUsageTracking: true,
        socialVerification: false,
        locationTracking: false,
        dataRetention: 'standard',
        lastUpdated: new Date(),
      },
    });

    await user.save();

    const token = generateToken(user._id.toString(), user.email);

    res.status(201).json({
      message: 'User registered successfully',
      user: {
        id: user._id,
        email: user.email,
        name: user.name,
      },
      token,
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ error: 'Failed to register user' });
  }
};

export const login = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      res.status(400).json({ error: 'Email and password are required' });
      return;
    }

    const user = await User.findOne({ email: email.toLowerCase() });

    if (!user) {
      res.status(401).json({ error: 'Invalid credentials' });
      return;
    }

    const passwordMatch = await comparePassword(password, user.passwordHash);

    if (!passwordMatch) {
      res.status(401).json({ error: 'Invalid credentials' });
      return;
    }

    const token = generateToken(user._id.toString(), user.email);

    res.json({
      message: 'Login successful',
      user: {
        id: user._id,
        email: user.email,
        name: user.name,
      },
      token,
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Failed to login' });
  }
};

export const logout = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    res.json({ message: 'Logout successful' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to logout' });
  }
};
