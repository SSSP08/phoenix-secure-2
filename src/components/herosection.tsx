import { CreditScore } from '@/types/credit';
import { Shield, TrendingUp, Users, Lock, ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ScoreRing from './ScoreRing';

interface HeroSectionProps {
  score: CreditScore;
}

const HeroSection = ({ score }: HeroSectionProps) => {
  return (
    <section className="relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="container py-12 lg:py-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div className="space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20">
              <Sparkles className="w-4 h-4 text-accent" />
              <span className="text-sm font-medium text-accent">Privacy-First Technology</span>
            </div>

            <h2 className="text-4xl lg:text-5xl font-bold text-foreground leading-tight">
              Your Credit Score,{' '}
              <span className="gradient-text">Your Privacy</span>
            </h2>

            <p className="text-lg text-muted-foreground max-w-lg mx-auto lg:mx-0">
              Get accurate credit assessments using privacy-preserving methods. 
              You control exactly what data is used—no hidden tracking, no data selling.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground shadow-lg shadow-accent/25 gap-2">
                View Your Score
                <ArrowRight className="w-4 h-4" />
              </Button>
              <Button size="lg" variant="outline" className="gap-2">
                <Lock className="w-4 h-4" />
                How It Works
              </Button>
            </div>

            {/* Trust indicators */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-border">
              <TrustStat icon={Shield} value="100%" label="Data Encrypted" />
              <TrustStat icon={Users} value="50K+" label="Users Trust Us" />
              <TrustStat icon={TrendingUp} value="99.9%" label="Accuracy" />
            </div>
          </div>

          {/* Right content - Score display */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              {/* Decorative rings */}
              <div className="absolute inset-0 -m-8">
                <div className="absolute inset-0 border-2 border-dashed border-accent/20 rounded-full animate-spin-slow" style={{ animationDuration: '30s' }} />
              </div>
              <div className="absolute inset-0 -m-16">
                <div className="absolute inset-0 border border-dashed border-primary/10 rounded-full animate-spin-slow" style={{ animationDuration: '45s', animationDirection: 'reverse' }} />
              </div>
              
              {/* Main score card */}
              <div className="relative bg-card rounded-3xl border border-border p-8 shadow-2xl shadow-primary/5">
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <div className="px-4 py-1 bg-success/10 border border-success/20 rounded-full">
                    <span className="text-xs font-medium text-success flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 bg-success rounded-full animate-pulse" />
                      Live Score
                    </span>
                  </div>
                </div>
                <ScoreRing score={score} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const TrustStat = ({ icon: Icon, value, label }: { icon: typeof Shield; value: string; label: string }) => (
  <div className="text-center">
    <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-muted mb-2">
      <Icon className="w-5 h-5 text-accent" />
    </div>
    <div className="text-lg font-bold text-foreground">{value}</div>
    <div className="text-xs text-muted-foreground">{label}</div>
  </div>
);

export default HeroSection;
