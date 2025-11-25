import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CTASection = () => {
  const navigate = useNavigate();

  const scanOptions = [
    {
      icon: 'FileText',
      title: 'Text & Email',
      description: 'Detect phishing in messages',
      route: '/text-email-upload',
      color: 'var(--color-primary)'
    },
    {
      icon: 'Image',
      title: 'Images',
      description: 'Identify deepfake photos',
      route: '/image-upload',
      color: 'var(--color-accent)'
    },
    {
      icon: 'Video',
      title: 'Videos',
      description: 'Analyze video authenticity',
      route: '/video-upload',
      color: 'var(--color-success)'
    }
  ];

  return (
    <section className="py-20 lg:py-32 bg-gradient-to-br from-primary via-primary/90 to-accent relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-10" />
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full mb-6">
          <Icon name="Zap" size={18} color="white" />
          <span className="text-sm font-medium text-white">Get Started in Seconds</span>
        </div>

        <h2 className="text-3xl lg:text-5xl font-bold text-white mb-6">
          Ready to Protect Your Digital Assets?
        </h2>
        
        <p className="text-lg text-white/90 max-w-3xl mx-auto mb-12">
          Start scanning for threats immediately. Choose your content type and experience enterprise-grade security powered by advanced AI technology.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {scanOptions?.map((option, index) => (
            <button
              key={index}
              onClick={() => navigate(option?.route)}
              className="group bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6 hover:bg-white/20 hover:border-white/40 transition-all duration-300"
            >
              <div className="w-16 h-16 bg-white/20 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                <Icon name={option?.icon} size={32} color="white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">
                {option?.title}
              </h3>
              <p className="text-sm text-white/80 mb-4">
                {option?.description}
              </p>
              <div className="flex items-center justify-center gap-2 text-white">
                <span className="text-sm font-medium">Start Scanning</span>
                <Icon name="ArrowRight" size={16} className="group-hover:translate-x-1 transition-transform duration-300" />
              </div>
            </button>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
          <Button
            variant="default"
            size="lg"
            iconName="Shield"
            iconPosition="left"
            onClick={() => navigate('/text-email-upload')}
            className="bg-white text-primary hover:bg-white/90"
          >
            Start Free Trial
          </Button>
          <Button
            variant="outline"
            size="lg"
            iconName="Calendar"
            iconPosition="left"
            className="border-white text-white hover:bg-white/10"
          >
            Schedule Demo
          </Button>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6 text-white/80 text-sm">
          <div className="flex items-center gap-2">
            <Icon name="Check" size={16} />
            <span>No credit card required</span>
          </div>
          <div className="flex items-center gap-2">
            <Icon name="Check" size={16} />
            <span>14-day free trial</span>
          </div>
          <div className="flex items-center gap-2">
            <Icon name="Check" size={16} />
            <span>Cancel anytime</span>
          </div>
        </div>
      </div>
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-accent/20 rounded-full blur-3xl" />
    </section>
  );
};

export default CTASection;