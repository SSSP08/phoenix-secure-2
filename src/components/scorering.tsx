import { CreditScore } from '@/types/credit';
import { Shield } from 'lucide-react';

interface ScoreRingProps {
  score: CreditScore;
}

const ScoreRing = ({ score }: ScoreRingProps) => {
  const percentage = (score.score / score.maxScore) * 100;
  const circumference = 2 * Math.PI * 45;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  const getScoreColor = () => {
    switch (score.rating) {
      case 'excellent': return 'stroke-score-excellent';
      case 'good': return 'stroke-accent';
      case 'fair': return 'stroke-warning';
      case 'poor': return 'stroke-destructive';
    }
  };

  const getRatingLabel = () => {
    switch (score.rating) {
      case 'excellent': return 'Excellent';
      case 'good': return 'Good';
      case 'fair': return 'Fair';
      case 'poor': return 'Needs Work';
    }
  };

  return (
    <div className="relative flex flex-col items-center">
      <div className="relative w-48 h-48">
        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
          {/* Background ring */}
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke="currentColor"
            strokeWidth="8"
            className="text-secondary"
          />
          {/* Score ring */}
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            strokeWidth="8"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className={`score-ring ${getScoreColor()}`}
            style={{ '--score-offset': strokeDashoffset } as React.CSSProperties}
          />
        </svg>
        
        {/* Center content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-4xl font-bold text-foreground">{score.score}</span>
          <span className="text-sm text-muted-foreground">of {score.maxScore}</span>
        </div>
      </div>

      {/* Rating badge */}
      <div className="mt-4 flex items-center gap-2">
        <span className={`px-3 py-1 rounded-full text-sm font-medium ${
          score.rating === 'excellent' ? 'bg-success/10 text-success' :
          score.rating === 'good' ? 'bg-accent/10 text-accent' :
          score.rating === 'fair' ? 'bg-warning/10 text-warning' :
          'bg-destructive/10 text-destructive'
        }`}>
          {getRatingLabel()}
        </span>
      </div>

      {/* Privacy indicator */}
      <div className="mt-4 flex items-center gap-2 text-sm">
        <Shield className="w-4 h-4 text-privacy-high privacy-pulse" />
        <span className="text-muted-foreground">
          Privacy Score: <span className="font-semibold text-foreground">{score.privacyScore}%</span>
        </span>
      </div>

      {/* Features used */}
      <p className="mt-2 text-xs text-muted-foreground">
        Using {score.featuresUsed} of {score.totalFeatures} data points
      </p>
    </div>
  );
};

export default ScoreRing;
