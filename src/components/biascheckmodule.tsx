import { BiasMetric } from '@/types/credit';
import { AlertTriangle, CheckCircle, AlertCircle } from 'lucide-react';

interface BiasCheckModuleProps {
  metrics: BiasMetric[];
}

const BiasCheckModule = ({ metrics }: BiasCheckModuleProps) => {
  const getStatusIcon = (status: BiasMetric['status']) => {
    switch (status) {
      case 'fair': return <CheckCircle className="w-5 h-5 text-success" />;
      case 'review': return <AlertTriangle className="w-5 h-5 text-warning" />;
      case 'concern': return <AlertCircle className="w-5 h-5 text-destructive" />;
    }
  };

  const getStatusBadge = (status: BiasMetric['status']) => {
    switch (status) {
      case 'fair': return 'bg-success/10 text-success';
      case 'review': return 'bg-warning/10 text-warning';
      case 'concern': return 'bg-destructive/10 text-destructive';
    }
  };

  const getStatusLabel = (status: BiasMetric['status']) => {
    switch (status) {
      case 'fair': return 'Fair';
      case 'review': return 'Review';
      case 'concern': return 'Concern';
    }
  };

  const fairCount = metrics.filter(m => m.status === 'fair').length;
  const reviewCount = metrics.filter(m => m.status === 'review').length;
  const concernCount = metrics.filter(m => m.status === 'concern').length;

  return (
    <div className="bg-card rounded-xl border border-border p-6 shadow-card">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Fairness Analysis</h3>
          <p className="text-sm text-muted-foreground">Bias detection across demographic groups</p>
        </div>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        <div className="text-center p-3 rounded-lg bg-success/5 border border-success/20">
          <div className="text-2xl font-bold text-success">{fairCount}</div>
          <div className="text-xs text-muted-foreground">Fair</div>
        </div>
        <div className="text-center p-3 rounded-lg bg-warning/5 border border-warning/20">
          <div className="text-2xl font-bold text-warning">{reviewCount}</div>
          <div className="text-xs text-muted-foreground">Review</div>
        </div>
        <div className="text-center p-3 rounded-lg bg-destructive/5 border border-destructive/20">
          <div className="text-2xl font-bold text-destructive">{concernCount}</div>
          <div className="text-xs text-muted-foreground">Concern</div>
        </div>
      </div>

      {/* Metrics */}
      <div className="space-y-4">
        {metrics.map((metric, index) => (
          <div 
            key={metric.category}
            className="fade-in-up p-4 rounded-lg bg-muted/30 border border-border"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                {getStatusIcon(metric.status)}
                <span className="font-medium text-foreground">{metric.category}</span>
              </div>
              <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getStatusBadge(metric.status)}`}>
                {getStatusLabel(metric.status)}
              </span>
            </div>

            {/* Comparison bars */}
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <span className="text-xs text-muted-foreground w-24 truncate">{metric.groupA.name}</span>
                <div className="flex-1 h-2 bg-secondary rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-accent rounded-full score-bar"
                    style={{ width: `${(metric.groupA.score / 850) * 100}%` }}
                  />
                </div>
                <span className="text-xs font-medium text-foreground w-10 text-right">{metric.groupA.score}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs text-muted-foreground w-24 truncate">{metric.groupB.name}</span>
                <div className="flex-1 h-2 bg-secondary rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-primary/60 rounded-full score-bar"
                    style={{ width: `${(metric.groupB.score / 850) * 100}%` }}
                  />
                </div>
                <span className="text-xs font-medium text-foreground w-10 text-right">{metric.groupB.score}</span>
              </div>
            </div>

            <div className="mt-2 text-xs text-muted-foreground text-right">
              Disparity: <span className={`font-medium ${
                metric.status === 'fair' ? 'text-success' :
                metric.status === 'review' ? 'text-warning' :
                'text-destructive'
              }`}>{metric.disparity}%</span>
            </div>
          </div>
        ))}
      </div>

      <p className="mt-4 text-xs text-muted-foreground text-center">
        Disparity under 5% is considered fair. Review recommended between 5-10%.
      </p>
    </div>
  );
};

export default BiasCheckModule;
