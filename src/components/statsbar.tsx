import { Shield, Eye, Database, Zap } from 'lucide-react';

interface StatsBarProps {
  featuresUsed: number;
  totalFeatures: number;
  privacyScore: number;
}

const StatsBar = ({ featuresUsed, totalFeatures, privacyScore }: StatsBarProps) => {
  return (
    <div className="bg-gradient-to-r from-primary/5 via-accent/5 to-primary/5 border-y border-border/50">
      <div className="container py-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
          <StatItem
            icon={Shield}
            value={`${privacyScore}%`}
            label="Privacy Score"
            color="text-success"
          />
          <StatItem
            icon={Database}
            value={`${featuresUsed}/${totalFeatures}`}
            label="Data Points Used"
            color="text-accent"
          />
          <StatItem
            icon={Eye}
            value="0"
            label="Third-Party Shares"
            color="text-primary"
          />
          <StatItem
            icon={Zap}
            value="Real-time"
            label="Score Updates"
            color="text-warning"
          />
        </div>
      </div>
    </div>
  );
};

const StatItem = ({ 
  icon: Icon, 
  value, 
  label, 
  color 
}: { 
  icon: typeof Shield; 
  value: string; 
  label: string; 
  color: string;
}) => (
  <div className="flex items-center gap-3">
    <div className={`p-2 rounded-lg bg-card border border-border ${color}`}>
      <Icon className="w-4 h-4" />
    </div>
    <div>
      <div className="text-lg font-bold text-foreground">{value}</div>
      <div className="text-xs text-muted-foreground">{label}</div>
    </div>
  </div>
);

export default StatsBar;
