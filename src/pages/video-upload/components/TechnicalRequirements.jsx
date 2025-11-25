import React from 'react';
import Icon from '../../../components/AppIcon';

const TechnicalRequirements = () => {
  const requirements = [
    {
      icon: 'Video',
      title: 'Video Quality',
      description: 'Minimum 720p resolution recommended',
      details: 'Higher resolution provides better analysis accuracy',
      color: 'var(--color-primary)'
    },
    {
      icon: 'Gauge',
      title: 'Frame Rate',
      description: '24-60 FPS for optimal detection',
      details: 'Standard frame rates ensure accurate temporal analysis',
      color: 'var(--color-accent)'
    },
    {
      icon: 'Clock',
      title: 'Duration Limits',
      description: 'Maximum 10 minutes per video',
      details: 'Longer videos may be split for processing',
      color: 'var(--color-warning)'
    },
    {
      icon: 'FileType',
      title: 'Codec Support',
      description: 'H.264, H.265, VP9 codecs',
      details: 'Standard codecs ensure compatibility',
      color: 'var(--color-success)'
    }
  ];

  return (
    <div className="w-full bg-card border border-border rounded-lg shadow-sm p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="flex items-center justify-center w-10 h-10 bg-primary/10 rounded-lg">
          <Icon name="Settings" size={20} color="var(--color-primary)" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-foreground">
            Technical Requirements
          </h3>
          <p className="text-sm text-muted-foreground">
            Optimal specifications for accurate analysis
          </p>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {requirements?.map((req, index) => (
          <div
            key={index}
            className="flex items-start gap-4 p-4 bg-muted/30 rounded-lg border border-border hover:border-accent transition-colors duration-200"
          >
            <div className="flex items-center justify-center w-12 h-12 bg-card rounded-lg flex-shrink-0">
              <Icon name={req?.icon} size={24} color={req?.color} />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-sm font-semibold text-foreground mb-1">
                {req?.title}
              </h4>
              <p className="text-sm text-foreground mb-1">
                {req?.description}
              </p>
              <p className="text-xs text-muted-foreground">
                {req?.details}
              </p>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6 p-4 bg-accent/5 border border-accent/20 rounded-lg">
        <div className="flex items-start gap-3">
          <Icon name="Info" size={20} color="var(--color-accent)" className="flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-foreground mb-1">
              Processing Time Estimate
            </p>
            <p className="text-xs text-muted-foreground">
              Analysis typically takes 2-5 minutes per minute of video content. Longer videos or higher resolutions may require additional processing time.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TechnicalRequirements;