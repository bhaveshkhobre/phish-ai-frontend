import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const HeroSection = () => {
  const navigate = useNavigate();

  return (
    <section className="relative bg-gradient-to-br from-primary/5 via-accent/5 to-background py-20 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-5" />
      
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full">
              <Icon name="Shield" size={18} color="var(--color-primary)" />
              <span className="text-sm font-medium text-primary">AI-Powered Security Platform</span>
            </div>

            <h1 className="text-4xl lg:text-6xl font-bold text-foreground leading-tight">
              Detect Phishing & Deepfakes with{' '}
              <span className="text-gradient">AI Precision</span>
            </h1>

            <p className="text-lg text-muted-foreground leading-relaxed">
              Protect yourself and your organization from digital deception. Our advanced AI analyzes text, images, and videos to identify phishing attempts and deepfake content with industry-leading accuracy.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                variant="default"
                size="lg"
                iconName="Scan"
                iconPosition="left"
                onClick={() => navigate('/text-email-upload')}
              >
                Start Scanning Now
              </Button>
              <Button
                variant="outline"
                size="lg"
                iconName="PlayCircle"
                iconPosition="left"
              >
                Watch Demo
              </Button>
            </div>

            <div className="flex items-center gap-8 pt-4">
              <div className="flex items-center gap-2">
                <Icon name="CheckCircle2" size={20} color="var(--color-success)" />
                <span className="text-sm text-muted-foreground">99.2% Accuracy</span>
              </div>
              <div className="flex items-center gap-2">
                <Icon name="Zap" size={20} color="var(--color-warning)" />
                <span className="text-sm text-muted-foreground">&lt;3s Analysis</span>
              </div>
              <div className="flex items-center gap-2">
                <Icon name="Lock" size={20} color="var(--color-primary)" />
                <span className="text-sm text-muted-foreground">Enterprise Secure</span>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="relative bg-card border-2 border-border rounded-2xl shadow-2xl p-8 space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Icon name="Shield" size={24} color="var(--color-primary)" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground">Live Scan Demo</h3>
                    <p className="text-sm text-muted-foreground">Real-time threat detection</p>
                  </div>
                </div>
                <div className="status-indicator success" />
              </div>

              <div className="space-y-4">
                <div className="bg-muted/50 rounded-lg p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-foreground">Phishing Detection</span>
                    <span className="text-sm font-data text-success">98.5%</span>
                  </div>
                  <div className="relative w-full h-2 bg-muted rounded-full overflow-hidden">
                    <div className="absolute top-0 left-0 h-full bg-gradient-to-r from-success to-success/80 rounded-full" style={{ width: '98.5%' }} />
                  </div>
                </div>

                <div className="bg-muted/50 rounded-lg p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-foreground">Deepfake Analysis</span>
                    <span className="text-sm font-data text-success">99.8%</span>
                  </div>
                  <div className="relative w-full h-2 bg-muted rounded-full overflow-hidden">
                    <div className="absolute top-0 left-0 h-full bg-gradient-to-r from-success to-success/80 rounded-full" style={{ width: '99.8%' }} />
                  </div>
                </div>

                <div className="bg-muted/50 rounded-lg p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-foreground">Content Verification</span>
                    <span className="text-sm font-data text-success">97.2%</span>
                  </div>
                  <div className="relative w-full h-2 bg-muted rounded-full overflow-hidden">
                    <div className="absolute top-0 left-0 h-full bg-gradient-to-r from-success to-success/80 rounded-full" style={{ width: '97.2%' }} />
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-border">
                <span className="text-xs text-muted-foreground">Last updated: 2 seconds ago</span>
                <div className="flex items-center gap-2">
                  <Icon name="TrendingUp" size={16} color="var(--color-success)" />
                  <span className="text-xs font-medium text-success">+2.3% accuracy</span>
                </div>
              </div>
            </div>

            <div className="absolute -top-4 -right-4 w-24 h-24 bg-accent/20 rounded-full blur-3xl" />
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-primary/20 rounded-full blur-3xl" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;