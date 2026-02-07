import { FeatureWeight } from '@/types/credit';
import { ShieldCheck, Shield, ShieldAlert } from 'lucide-react';

interface FeatureWeightsChartProps {
  weights: FeatureWeight[];
}

const FeatureWeightsChart = ({ weights }: FeatureWeightsChartProps) => {
  const maxContribution = Math.max(...weights.map(w => w.contribution));

  const getPrivacyIcon = (level: FeatureWeight['privacyLevel']) => {
    switch (level) {
      case 'high': return <ShieldCheck className="w-3.5 h-3.5 text-privacy-high" />;
      case 'medium': return <Shield className="w-3.5 h-3.5 text-privacy-medium" />;
      case 'low': return <ShieldAlert className="w-3.5 h-3.5 text-privacy-low" />;
    }
  };

  const getBarColor = (level: FeatureWeight['privacyLevel']) => {
    switch (level) {
      case 'high': return 'bg-accent';
      case 'medium': return 'bg-warning';
      case 'low': return 'bg-destructive';
    }
  };

  return (
    <div className="bg-card rounded-xl border border-border p-6 shadow-card">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Score Breakdown</h3>
          <p className="text-sm text-muted-foreground">How each feature contributes to your score</p>
        </div>
      </div>

      <div className="space-y-4">
        {weights.map((weight, index) => (
          <div 
            key={weight.id} 
            className="fade-in-up"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="flex items-center justify-between mb-1.5">
              <div className="flex items-center gap-2">
                {getPrivacyIcon(weight.privacyLevel)}
                <span className="text-sm font-medium text-foreground">{weight.name}</span>
              </div>
              <span className="text-sm text-muted-foreground">
                +{weight.contribution} pts ({weight.weight}%)
              </span>
            </div>
            <div className="h-3 bg-secondary rounded-full overflow-hidden">
              <div 
                className={`h-full ${getBarColor(weight.privacyLevel)} score-bar rounded-full`}
                style={{ 
                  width: `${(weight.contribution / maxContribution) * 100}%`,
                  animationDelay: `${index * 100 + 200}ms`
                }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 pt-4 border-t border-border">
        <div className="flex items-center justify-center gap-6 text-xs">
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-privacy-high" />
            <span className="text-muted-foreground">High Privacy</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Shield className="w-4 h-4 text-privacy-medium" />
            <span className="text-muted-foreground">Medium</span>
          </div>
          <div className="flex items-center gap-1.5">
            <ShieldAlert className="w-4 h-4 text-privacy-low" />
            <span className="text-muted-foreground">Low</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeatureWeightsChart;
