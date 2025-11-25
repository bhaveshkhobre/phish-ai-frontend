import React from 'react';
import Icon from '../AppIcon';

const ProgressIndicator = ({ 
  progress = 0, 
  status = 'idle',
  fileName = '',
  fileSize = '',
  stage = '',
  showDetails = true 
}) => {
  const getStatusConfig = () => {
    switch (status) {
      case 'uploading':
        return {
          icon: 'Upload',
          color: 'var(--color-accent)',
          bgColor: 'bg-accent/10',
          label: 'Uploading',
          showProgress: true
        };
      case 'processing':
        return {
          icon: 'Loader2',
          color: 'var(--color-primary)',
          bgColor: 'bg-primary/10',
          label: 'Analyzing',
          showProgress: true,
          animate: true
        };
      case 'complete':
        return {
          icon: 'CheckCircle2',
          color: 'var(--color-success)',
          bgColor: 'bg-success/10',
          label: 'Complete',
          showProgress: false
        };
      case 'error':
        return {
          icon: 'AlertCircle',
          color: 'var(--color-error)',
          bgColor: 'bg-error/10',
          label: 'Error',
          showProgress: false
        };
      default:
        return {
          icon: 'FileUp',
          color: 'var(--color-muted-foreground)',
          bgColor: 'bg-muted',
          label: 'Ready',
          showProgress: false
        };
    }
  };

  const config = getStatusConfig();
  const progressPercentage = Math.min(Math.max(progress, 0), 100);

  return (
    <div className="w-full bg-card border border-border rounded-lg shadow-sm p-6">
      <div className="flex items-start gap-4">
        <div className={`flex items-center justify-center w-12 h-12 rounded-lg flex-shrink-0 ${config?.bgColor}`}>
          <Icon 
            name={config?.icon} 
            size={24} 
            color={config?.color}
            className={config?.animate ? 'animate-spin' : ''}
          />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-base font-semibold text-foreground">
              {config?.label}
            </h3>
            {config?.showProgress && (
              <span className="text-sm font-medium text-foreground font-data">
                {progressPercentage}%
              </span>
            )}
          </div>

          {showDetails && fileName && (
            <div className="mb-3">
              <p className="text-sm text-foreground truncate mb-1">{fileName}</p>
              {fileSize && (
                <p className="text-xs text-muted-foreground">{fileSize}</p>
              )}
            </div>
          )}

          {config?.showProgress && (
            <div className="relative w-full h-2 bg-muted rounded-full overflow-hidden">
              <div
                className="absolute top-0 left-0 h-full bg-gradient-to-r from-primary to-accent transition-all duration-300 ease-out"
                style={{ width: `${progressPercentage}%` }}
              />
            </div>
          )}

          {stage && status === 'processing' && (
            <div className="mt-3 flex items-center gap-2">
              <div className="status-indicator success" />
              <span className="text-xs text-muted-foreground">{stage}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProgressIndicator;