import React from 'react';
import Icon from '../../../components/AppIcon';

const FormatGuidelines = () => {
  const guidelines = [
    {
      icon: 'FileImage',
      title: 'Supported Formats',
      description: 'JPG, PNG, GIF, WebP',
      color: 'var(--color-primary)'
    },
    {
      icon: 'Maximize2',
      title: 'Optimal Resolution',
      description: '1920x1080 or higher',
      color: 'var(--color-accent)'
    },
    {
      icon: 'HardDrive',
      title: 'File Size Limit',
      description: 'Maximum 10 MB per image',
      color: 'var(--color-secondary)'
    },
    {
      icon: 'Layers',
      title: 'Batch Processing',
      description: 'Up to 10 images at once',
      color: 'var(--color-success)'
    }
  ];

  const qualityTips = [
    'Use original, uncompressed images when possible',
    'Avoid heavily filtered or edited images for baseline analysis',
    'Ensure good lighting and focus in captured photos',
    'Higher resolution images provide more accurate detection'
  ];

  return (
    <div className="w-full space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {guidelines?.map((guideline, index) => (
          <div
            key={index}
            className="flex items-start gap-3 p-4 bg-card border border-border rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200"
          >
            <div className="flex items-center justify-center w-10 h-10 bg-muted rounded-lg flex-shrink-0">
              <Icon name={guideline?.icon} size={20} color={guideline?.color} />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-sm font-semibold text-foreground mb-1">
                {guideline?.title}
              </h4>
              <p className="text-xs text-muted-foreground">
                {guideline?.description}
              </p>
            </div>
          </div>
        ))}
      </div>
      <div className="bg-card border border-border rounded-lg shadow-sm p-4">
        <div className="flex items-start gap-3 mb-3">
          <div className="flex items-center justify-center w-8 h-8 bg-accent/10 rounded-lg flex-shrink-0">
            <Icon name="Sparkles" size={16} color="var(--color-accent)" />
          </div>
          <div>
            <h4 className="text-sm font-semibold text-foreground mb-1">
              Quality Recommendations
            </h4>
            <p className="text-xs text-muted-foreground">
              Follow these tips for optimal deepfake detection accuracy
            </p>
          </div>
        </div>
        <ul className="space-y-2 ml-11">
          {qualityTips?.map((tip, index) => (
            <li key={index} className="flex items-start gap-2 text-xs text-muted-foreground">
              <Icon name="Check" size={14} color="var(--color-success)" className="flex-shrink-0 mt-0.5" />
              <span>{tip}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default FormatGuidelines;