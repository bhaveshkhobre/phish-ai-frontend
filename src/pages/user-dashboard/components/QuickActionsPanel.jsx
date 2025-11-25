import React from 'react';
import { useNavigate } from 'react-router-dom';

import Icon from '../../../components/AppIcon';

const QuickActionsPanel = () => {
  const navigate = useNavigate();

  const quickActions = [
    {
      id: 'text_scan',
      label: 'Scan Text/Email',
      description: 'Analyze text content for phishing',
      icon: 'FileText',
      color: 'var(--color-primary)',
      bgColor: 'bg-primary/10',
      path: '/text-email-upload'
    },
    {
      id: 'image_scan',
      label: 'Scan Image',
      description: 'Detect deepfakes in images',
      icon: 'Image',
      color: 'var(--color-accent)',
      bgColor: 'bg-accent/10',
      path: '/image-upload'
    },
    {
      id: 'video_scan',
      label: 'Scan Video',
      description: 'Analyze video authenticity',
      icon: 'Video',
      color: 'var(--color-secondary)',
      bgColor: 'bg-secondary/10',
      path: '/video-upload'
    }
  ];

  return (
    <div className="bg-card border border-border rounded-lg shadow-sm p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="flex items-center justify-center w-10 h-10 bg-accent/10 rounded-lg">
          <Icon name="Zap" size={20} color="var(--color-accent)" />
        </div>
        <div>
          <h3 className="text-base font-semibold text-foreground">Quick Actions</h3>
          <p className="text-xs text-muted-foreground">Start a new security scan</p>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {quickActions?.map((action) => (
          <button
            key={action?.id}
            onClick={() => navigate(action?.path)}
            className="group flex flex-col items-start p-4 rounded-lg border-2 border-border hover:border-accent hover:shadow-md transition-all duration-200"
          >
            <div className={`flex items-center justify-center w-12 h-12 rounded-lg mb-3 ${action?.bgColor} group-hover:scale-110 transition-transform duration-200`}>
              <Icon name={action?.icon} size={24} color={action?.color} />
            </div>
            <h4 className="text-sm font-semibold text-foreground mb-1">
              {action?.label}
            </h4>
            <p className="text-xs text-muted-foreground">
              {action?.description}
            </p>
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuickActionsPanel;