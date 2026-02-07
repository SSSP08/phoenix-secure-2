import mongoose, { Schema, Document } from 'mongoose';

export interface IBiasAnalysis extends Document {
  userId: string;
  category: string;
  groupA: {
    name: string;
    score: number;
    sampleSize: number;
  };
  groupB: {
    name: string;
    score: number;
    sampleSize: number;
  };
  disparity: number;
  status: 'fair' | 'review' | 'concern';
  recommendation: string;
  createdAt: Date;
  analyzedAt: Date;
}

const biasAnalysisSchema = new Schema<IBiasAnalysis>(
  {
    userId: {
      type: String,
      required: true,
      index: true,
    },
    category: {
      type: String,
      required: true,
    },
    groupA: {
      name: String,
      score: Number,
      sampleSize: Number,
    },
    groupB: {
      name: String,
      score: Number,
      sampleSize: Number,
    },
    disparity: Number,
    status: {
      type: String,
      enum: ['fair', 'review', 'concern'],
      default: 'fair',
    },
    recommendation: String,
    analyzedAt: {
      type: Date,
      default: () => new Date(),
    },
  },
  {
    timestamps: true,
  }
);

export const BiasAnalysis = mongoose.model<IBiasAnalysis>(
  'BiasAnalysis',
  biasAnalysisSchema
);
