import { useState } from 'react';
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import StatsBar from '@/components/StatsBar';
import ConsentPanel from '@/components/ConsentPanel';
import FeatureWeightsChart from '@/components/FeatureWeightsChart';
import BiasCheckModule from '@/components/BiasCheckModule';
import Footer from '@/components/Footer';
import { initialFeatures, calculateCreditScore, getFeatureWeights, biasMetrics } from '@/data/mockData';
import { DataFeature } from '@/types/credit';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { BarChart3, Shield, Scale, Settings2 } from 'lucide-react';

const Index = () => {
  const [features, setFeatures] = useState<DataFeature[]>(initialFeatures);
  
  const handleToggle = (id: string, enabled: boolean) => {
    setFeatures(prev => prev.map(f => 
      f.id === id ? { ...f, enabled } : f
    ));
  };

  const score = calculateCreditScore(features);
  const weights = getFeatureWeights(features);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Hero section */}
        <HeroSection score={score} />

        {/* Stats bar */}
        <StatsBar 
          featuresUsed={score.featuresUsed} 
          totalFeatures={score.totalFeatures} 
          privacyScore={score.privacyScore} 
        />

        {/* Main dashboard content */}
        <section className="container py-12">
          <div className="mb-8 text-center">
            <h3 className="text-2xl font-bold text-foreground mb-2">Your Privacy Dashboard</h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Take full control of your data. Toggle features on or off to see how they impact your score, 
              and review our fairness metrics to ensure equitable treatment.
            </p>
          </div>

          <Tabs defaultValue="consent" className="w-full">
            <div className="flex justify-center mb-8">
              <TabsList className="grid grid-cols-4 h-auto p-1 bg-muted/50">
                <TabsTrigger 
                  value="consent" 
                  className="flex items-center gap-2 px-6 py-3 data-[state=active]:bg-card data-[state=active]:shadow-sm"
                >
                  <Shield className="w-4 h-4" />
                  <span className="hidden sm:inline">Data Consent</span>
                </TabsTrigger>
                <TabsTrigger 
                  value="weights" 
                  className="flex items-center gap-2 px-6 py-3 data-[state=active]:bg-card data-[state=active]:shadow-sm"
                >
                  <BarChart3 className="w-4 h-4" />
                  <span className="hidden sm:inline">Score Weights</span>
                </TabsTrigger>
                <TabsTrigger 
                  value="breakdown" 
                  className="flex items-center gap-2 px-6 py-3 data-[state=active]:bg-card data-[state=active]:shadow-sm"
                >
                  <Settings2 className="w-4 h-4" />
                  <span className="hidden sm:inline">Methodology</span>
                </TabsTrigger>
                <TabsTrigger 
                  value="fairness" 
                  className="flex items-center gap-2 px-6 py-3 data-[state=active]:bg-card data-[state=active]:shadow-sm"
                >
                  <Scale className="w-4 h-4" />
                  <span className="hidden sm:inline">Fairness</span>
                </TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="consent" className="animate-fade-in">
              <ConsentPanel features={features} onToggle={handleToggle} />
            </TabsContent>

            <TabsContent value="weights" className="animate-fade-in">
              <FeatureWeightsChart weights={weights} />
            </TabsContent>

            <TabsContent value="breakdown" className="animate-fade-in">
              <div className="max-w-4xl mx-auto bg-card rounded-2xl border border-border p-8 shadow-card">
                <h3 className="text-xl font-semibold text-foreground mb-2">Scoring Methodology</h3>
                <p className="text-muted-foreground mb-8">
                  Our scoring engine uses a weighted average of enabled features, processed on anonymized 
                  or partially obfuscated data. No raw personal data is ever stored or transmitted.
                </p>
                
                <div className="grid md:grid-cols-3 gap-6 mb-8">
                  <MetricCard 
                    value={score.featuresUsed.toString()} 
                    label="Active Features"
                    color="bg-accent/10 text-accent"
                  />
                  <MetricCard 
                    value={`${score.privacyScore}%`} 
                    label="Privacy Score"
                    color="bg-success/10 text-success"
                  />
                  <MetricCard 
                    value="0" 
                    label="Data Points Shared"
                    color="bg-primary/10 text-primary"
                  />
                </div>

                <div className="p-6 rounded-xl bg-gradient-to-br from-accent/5 to-primary/5 border border-accent/20">
                  <h4 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                    <Shield className="w-5 h-5 text-accent" />
                    How It Works
                  </h4>
                  <ol className="text-muted-foreground space-y-3">
                    <li className="flex gap-3">
                      <span className="flex-shrink-0 w-6 h-6 rounded-full bg-accent/20 text-accent text-sm font-medium flex items-center justify-center">1</span>
                      <span>Select which data points you consent to use</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="flex-shrink-0 w-6 h-6 rounded-full bg-accent/20 text-accent text-sm font-medium flex items-center justify-center">2</span>
                      <span>Data is processed locally or via secure enclaves</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="flex-shrink-0 w-6 h-6 rounded-full bg-accent/20 text-accent text-sm font-medium flex items-center justify-center">3</span>
                      <span>Only the final score is transmitted, never raw data</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="flex-shrink-0 w-6 h-6 rounded-full bg-accent/20 text-accent text-sm font-medium flex items-center justify-center">4</span>
                      <span>Revoke consent anytime with immediate effect</span>
                    </li>
                  </ol>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="fairness" className="animate-fade-in">
              <BiasCheckModule metrics={biasMetrics} />
            </TabsContent>
          </Tabs>
        </section>
      </main>

      <Footer />
    </div>
  );
};

const MetricCard = ({ value, label, color }: { value: string; label: string; color: string }) => (
  <div className={`p-6 rounded-xl ${color} border border-border/50`}>
    <div className="text-3xl font-bold mb-1">{value}</div>
    <div className="text-sm opacity-80">{label}</div>
  </div>
);

export default Index;
