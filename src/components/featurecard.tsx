import { DataFeature } from '@/types/credit';
import { Switch } from '@/components/ui/switch';
import { Shield, ShieldAlert, ShieldCheck, Receipt, Smartphone, PieChart, Calendar, Users, MapPin, HelpCircle, LucideIcon } from 'lucide-react';

const iconMap: Record<string, LucideIcon> = {
  Receipt,
  Smartphone,
  PieChart,
  Calendar,
  Users,
  MapPin,
};

interface FeatureCardProps {
  feature: DataFeature;
  onToggle: (id: string, enabled: boolean) => void;
  animationDelay?: number;
}

const FeatureCard = ({ feature, onToggle, animationDelay = 0 }: FeatureCardProps) => {
  const IconComponent = iconMap[feature.icon] || HelpCircle;
  
  const getPrivacyIcon = () => {
    switch (feature.privacyLevel) {
      case 'high': return <ShieldCheck className="w-4 h-4 text-privacy-high" />;
      case 'medium': return <Shield className="w-4 h-4 text-privacy-medium" />;
      case 'low': return <ShieldAlert className="w-4 h-4 text-privacy-low" />;
    }
  };

  const getPrivacyLabel = () => {
    switch (feature.privacyLevel) {
      case 'high': return 'High Privacy';
      case 'medium': return 'Medium Privacy';
      case 'low': return 'Low Privacy';
    }
  };

  const getCategoryColor = () => {
    switch (feature.category) {
      case 'payment': return 'bg-accent/10 text-accent';
      case 'device': return 'bg-primary/10 text-primary';
      case 'behavior': return 'bg-warning/10 text-warning';
      case 'identity': return 'bg-success/10 text-success';
    }
  };

  return (
    <div 
      className={`feature-card p-4 rounded-lg bg-card border border-border shadow-card fade-in-up ${
        feature.enabled ? 'ring-1 ring-accent/30' : 'opacity-75'
      }`}
      style={{ animationDelay: `${animationDelay}ms` }}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-3 flex-1">
          <div className={`p-2 rounded-lg ${getCategoryColor()}`}>
            <IconComponent className="w-5 h-5" />
          </div>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="font-semibold text-foreground text-sm">{feature.name}</h3>
              <div className="flex items-center gap-1">
                {getPrivacyIcon()}
                <span className="text-xs text-muted-foreground">{getPrivacyLabel()}</span>
              </div>
            </div>
            <p className="mt-1 text-xs text-muted-foreground line-clamp-2">
              {feature.description}
            </p>
            
            {feature.enabled && feature.currentValue !== undefined && (
              <div className="mt-2">
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="text-muted-foreground">Current Score</span>
                  <span className="font-medium text-foreground">{feature.currentValue}%</span>
                </div>
                <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-accent score-bar rounded-full"
                    style={{ width: `${feature.currentValue}%` }}
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        <Switch
          checked={feature.enabled}
          onCheckedChange={(checked) => onToggle(feature.id, checked)}
          className="mt-1"
        />
      </div>

      <div className="mt-3 flex items-center justify-between text-xs">
        <span className={`px-2 py-0.5 rounded-full capitalize ${getCategoryColor()}`}>
          {feature.category}
        </span>
        <span className="text-muted-foreground">
          Weight: <span className="font-medium text-foreground">{feature.weight}%</span>
        </span>
      </div>
    </div>
  );
};

export default FeatureCard;
