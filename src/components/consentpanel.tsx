import { DataFeature } from '@/types/credit';
import FeatureCard from './FeatureCard';
import { Info, ShieldCheck } from 'lucide-react';

interface ConsentPanelProps {
  features: DataFeature[];
  onToggle: (id: string, enabled: boolean) => void;
}

const ConsentPanel = ({ features, onToggle }: ConsentPanelProps) => {
  const enabledCount = features.filter(f => f.enabled).length;
  const highPrivacyCount = features.filter(f => f.enabled && f.privacyLevel === 'high').length;

  return (
    <div className="bg-card rounded-xl border border-border p-6 shadow-card">
      <div className="flex items-center justify-between mb-2">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Data Consent & Control</h3>
          <p className="text-sm text-muted-foreground">You control exactly what data is used</p>
        </div>
        <div className="flex items-center gap-1 px-3 py-1 rounded-full bg-accent/10">
          <ShieldCheck className="w-4 h-4 text-accent" />
          <span className="text-sm font-medium text-accent">{highPrivacyCount}/{enabledCount} High Privacy</span>
        </div>
      </div>

      {/* Info banner */}
      <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/50 border border-border mb-6">
        <Info className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
        <p className="text-xs text-muted-foreground">
          Toggle features on or off to control what data contributes to your score. 
          High-privacy features use anonymized data. Your raw data is never stored.
        </p>
      </div>

      {/* Category sections */}
      <div className="space-y-6">
        {(['payment', 'device', 'behavior', 'identity'] as const).map(category => {
          const categoryFeatures = features.filter(f => f.category === category);
          if (categoryFeatures.length === 0) return null;

          return (
            <div key={category}>
              <h4 className="text-sm font-medium text-muted-foreground uppercase tracking-wide mb-3 capitalize">
                {category} Data
              </h4>
              <div className="grid gap-3">
                {categoryFeatures.map((feature, index) => (
                  <FeatureCard 
                    key={feature.id} 
                    feature={feature} 
                    onToggle={onToggle}
                    animationDelay={index * 100}
                  />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ConsentPanel;
