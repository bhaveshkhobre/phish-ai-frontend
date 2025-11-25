import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const FeaturesSection = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: 'FileText',
      title: 'Phishing Detection',
      description: 'Advanced AI algorithms analyze text messages and emails to identify sophisticated phishing attempts, suspicious links, and social engineering tactics.',
      stats: '99.2% Detection Rate',
      color: 'var(--color-primary)',
      bgColor: 'bg-primary/10',
      route: '/text-email-upload',
      capabilities: [
        'Email header analysis',
        'URL reputation checking',
        'Content pattern recognition',
        'Sender verification'
      ]
    },
    {
      icon: 'Image',
      title: 'Deepfake Analysis',
      description: 'State-of-the-art computer vision technology detects manipulated images and videos, identifying subtle artifacts and inconsistencies invisible to the human eye.',
      stats: '98.7% Accuracy',
      color: 'var(--color-accent)',
      bgColor: 'bg-accent/10',
      route: '/image-upload',
      capabilities: [
        'Facial manipulation detection',
        'Artifact identification',
        'Metadata verification',
        'Frame-by-frame analysis'
      ]
    },
    {
      icon: 'Shield',
      title: 'Comprehensive Scanning',
      description: 'Multi-layered security analysis combining multiple AI models to provide detailed threat assessments with confidence scores and actionable insights.',
      stats: '&lt;3s Processing Time',
      color: 'var(--color-success)',
      bgColor: 'bg-success/10',
      route: '/user-dashboard',
      capabilities: [
        'Real-time threat scoring',
        'Detailed explanations',
        'Historical tracking',
        'Batch processing'
      ]
    }
  ];

  return (
    <section className="py-20 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/10 rounded-full mb-6">
            <Icon name="Sparkles" size={18} color="var(--color-accent)" />
            <span className="text-sm font-medium text-accent">Powerful Features</span>
          </div>
          <h2 className="text-3xl lg:text-5xl font-bold text-foreground mb-4">
            Enterprise-Grade Security Tools
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Leverage cutting-edge AI technology to protect against evolving digital threats with comprehensive detection capabilities.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {features?.map((feature, index) => (
            <div
              key={index}
              className="group bg-card border border-border rounded-2xl p-8 hover:shadow-xl hover:border-accent/50 transition-all duration-300"
            >
              <div className={`w-16 h-16 ${feature?.bgColor} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <Icon name={feature?.icon} size={32} color={feature?.color} />
              </div>

              <h3 className="text-2xl font-bold text-foreground mb-3">
                {feature?.title}
              </h3>

              <p className="text-muted-foreground mb-6 leading-relaxed">
                {feature?.description}
              </p>

              <div className="space-y-3 mb-6">
                {feature?.capabilities?.map((capability, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <Icon name="Check" size={16} color={feature?.color} />
                    <span className="text-sm text-foreground">{capability}</span>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between pt-6 border-t border-border">
                <div className="flex items-center gap-2">
                  <Icon name="TrendingUp" size={16} color={feature?.color} />
                  <span className="text-sm font-medium text-foreground">{feature?.stats}</span>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  iconName="ArrowRight"
                  iconPosition="right"
                  onClick={() => { console.log('goto', feature.route); navigate(feature.route); }}
                >
                  Try Now
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;