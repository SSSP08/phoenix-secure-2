import mongoose, { Schema, Document } from 'mongoose';
import { DataFeature, CreditScore, BiasMetric, ConsentSettings } from '../types/index.js';

export interface IUser extends Document {
  email: string;
  name: string;
  passwordHash: string;
  features: DataFeature[];
  creditScore: CreditScore;
  biasMetrics: BiasMetric[];
  consent: ConsentSettings;
  createdAt: Date;
  updatedAt: Date;
}

const featureSchema = new Schema({
  id: String,
  name: String,
  description: String,
  privacyLevel: {
    type: String,
    enum: ['high', 'medium', 'low'],
  },
  category: {
    type: String,
    enum: ['payment', 'device', 'behavior', 'identity'],
  },
  enabled: Boolean,
  weight: Number,
  currentValue: Number,
  icon: String,
});

const creditScoreSchema = new Schema({
  score: Number,
  maxScore: Number,
  rating: {
    type: String,
    enum: ['excellent', 'good', 'fair', 'poor'],
  },
  privacyScore: Number,
  lastUpdated: Date,
  featuresUsed: Number,
  totalFeatures: Number,
});

const biasMetricSchema = new Schema({
  category: String,
  groupA: {
    name: String,
    score: Number,
  },
  groupB: {
    name: String,
    score: Number,
  },
  disparity: Number,
  status: {
    type: String,
    enum: ['fair', 'review', 'concern'],
  },
});

const consentSchema = new Schema({
  billPaymentTracking: Boolean,
  deviceReputation: Boolean,
  appUsageTracking: Boolean,
  socialVerification: Boolean,
  locationTracking: Boolean,
  dataRetention: {
    type: String,
    enum: ['minimal', 'standard', 'extended'],
  },
  lastUpdated: Date,
});

const userSchema = new Schema<IUser>(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    name: {
      type: String,
      required: true,
    },
    passwordHash: {
      type: String,
      required: true,
    },
    features: [featureSchema],
    creditScore: creditScoreSchema,
    biasMetrics: [biasMetricSchema],
    consent: consentSchema,
  },
  {
    timestamps: true,
  }
);

export const User = mongoose.model<IUser>('User', userSchema);
