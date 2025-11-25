import React from 'react';
import Icon from '../../../components/AppIcon';

const UploadQueue = ({ queueItems, onRemoveItem, onClearQueue }) => {
  const getStatusConfig = (status) => {
    switch (status) {
      case 'uploading':
        return {
          icon: 'Upload',
          color: 'var(--color-accent)',
          bgColor: 'bg-accent/10',
          label: 'Uploading',
          showProgress: true
        };
      case 'preprocessing':
        return {
          icon: 'Cog',
          color: 'var(--color-primary)',
          bgColor: 'bg-primary/10',
          label: 'Preprocessing',
          showProgress: true,
          animate: true
        };
      case 'analyzing':
        return {
          icon: 'Scan',
          color: 'var(--color-warning)',
          bgColor: 'bg-warning/10',
          label: 'Analyzing',
          showProgress: true,
          animate: true
        };
      case 'completed':
        return {
          icon: 'CheckCircle2',
          color: 'var(--color-success)',
          bgColor: 'bg-success/10',
          label: 'Completed',
          showProgress: false
        };
      case 'error':
        return {
          icon: 'AlertCircle',
          color: 'var(--color-error)',
          bgColor: 'bg-error/10',
          label: 'Failed',
          showProgress: false
        };
      default:
        return {
          icon: 'Clock',
          color: 'var(--color-muted-foreground)',
          bgColor: 'bg-muted',
          label: 'Queued',
          showProgress: false
        };
    }
  };

  const formatTime = (seconds) => {
    if (seconds < 60) return `${seconds}s`;
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}m ${remainingSeconds}s`;
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes?.[i];
  };

  if (queueItems?.length === 0) {
    return (
      <div className="w-full bg-card border border-border rounded-lg shadow-sm p-8 text-center">
        <div className="flex justify-center mb-4">
          <div className="flex items-center justify-center w-16 h-16 bg-muted rounded-full">
            <Icon name="Inbox" size={32} color="var(--color-muted-foreground)" />
          </div>
        </div>
        <h3 className="text-lg font-semibold text-foreground mb-2">
          No Videos in Queue
        </h3>
        <p className="text-sm text-muted-foreground">
          Upload videos to start the analysis process
        </p>
      </div>
    );
  }

  return (
    <div className="w-full bg-card border border-border rounded-lg shadow-sm overflow-hidden">
      <div className="flex items-center justify-between p-4 border-b border-border bg-muted/30">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 bg-primary/10 rounded-lg">
            <Icon name="List" size={20} color="var(--color-primary)" />
          </div>
          <div>
            <h3 className="text-base font-semibold text-foreground">
              Upload Queue
            </h3>
            <p className="text-xs text-muted-foreground">
              {queueItems?.length} video{queueItems?.length !== 1 ? 's' : ''} in queue
            </p>
          </div>
        </div>
        {queueItems?.length > 0 && (
          <button
            onClick={onClearQueue}
            className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-error hover:bg-error/10 rounded-md transition-colors duration-200"
          >
            <Icon name="Trash2" size={16} />
            <span>Clear All</span>
          </button>
        )}
      </div>
      <div className="divide-y divide-border max-h-[500px] overflow-y-auto">
        {queueItems?.map((item) => {
          const config = getStatusConfig(item?.status);
          return (
            <div key={item?.id} className="p-4 hover:bg-muted/30 transition-colors duration-200">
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
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground truncate">
                        {item?.fileName}
                      </p>
                      <div className="flex items-center gap-3 mt-1">
                        <span className="text-xs text-muted-foreground">
                          {formatFileSize(item?.fileSize)}
                        </span>
                        <span className="text-xs text-muted-foreground">•</span>
                        <span className="text-xs text-muted-foreground">
                          {item?.duration}
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={() => onRemoveItem(item?.id)}
                      className="flex-shrink-0 p-1 rounded-md hover:bg-error/10 transition-colors duration-200"
                      aria-label="Remove from queue"
                    >
                      <Icon name="X" size={16} color="var(--color-error)" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-medium text-foreground">
                      {config?.label}
                    </span>
                    {config?.showProgress && (
                      <span className="text-xs font-medium text-foreground font-data">
                        {item?.progress}%
                      </span>
                    )}
                  </div>

                  {config?.showProgress && (
                    <div className="relative w-full h-1.5 bg-muted rounded-full overflow-hidden mb-2">
                      <div
                        className="absolute top-0 left-0 h-full bg-gradient-to-r from-primary to-accent transition-all duration-300 ease-out"
                        style={{ width: `${item?.progress}%` }}
                      />
                    </div>
                  )}

                  {item?.estimatedTime && item?.status !== 'completed' && item?.status !== 'error' && (
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Icon name="Clock" size={12} />
                      <span>Est. {formatTime(item?.estimatedTime)} remaining</span>
                    </div>
                  )}

                  {item?.stage && (
                    <div className="flex items-center gap-2 mt-2">
                      <div className="status-indicator success" />
                      <span className="text-xs text-muted-foreground">{item?.stage}</span>
                    </div>
                  )}

                  {item?.error && (
                    <div className="mt-2 p-2 bg-error/10 border border-error/20 rounded-md">
                      <p className="text-xs text-error">{item?.error}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default UploadQueue;