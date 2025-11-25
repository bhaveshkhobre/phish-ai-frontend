import React from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ImagePreviewCard = ({ 
  file, 
  preview, 
  status = 'pending',
  progress = 0,
  onRemove,
  index 
}) => {
  const getStatusConfig = () => {
    switch (status) {
      case 'uploading':
        return {
          icon: 'Upload',
          color: 'var(--color-accent)',
          bgColor: 'bg-accent/10',
          label: 'Uploading'
        };
      case 'processing':
        return {
          icon: 'Loader2',
          color: 'var(--color-primary)',
          bgColor: 'bg-primary/10',
          label: 'Processing',
          animate: true
        };
      case 'complete':
        return {
          icon: 'CheckCircle2',
          color: 'var(--color-success)',
          bgColor: 'bg-success/10',
          label: 'Ready'
        };
      case 'error':
        return {
          icon: 'AlertCircle',
          color: 'var(--color-error)',
          bgColor: 'bg-error/10',
          label: 'Error'
        };
      default:
        return {
          icon: 'Image',
          color: 'var(--color-muted-foreground)',
          bgColor: 'bg-muted',
          label: 'Pending'
        };
    }
  };

  const config = getStatusConfig();
  const fileSizeInMB = (file?.size / (1024 * 1024))?.toFixed(2);

  return (
    <div className="relative bg-card border border-border rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-200">
      <div className="relative aspect-video bg-muted overflow-hidden">
        <Image
          src={preview}
          alt={`Preview of uploaded image ${file?.name} showing ${file?.type?.split('/')?.[1]} format content`}
          className="w-full h-full object-cover"
        />
        
        <div className="absolute top-2 right-2 flex items-center gap-2">
          <div className={`flex items-center justify-center w-8 h-8 rounded-full ${config?.bgColor} backdrop-blur-sm`}>
            <Icon 
              name={config?.icon} 
              size={16} 
              color={config?.color}
              className={config?.animate ? 'animate-spin' : ''}
            />
          </div>
          
          {status === 'pending' && (
            <Button
              variant="destructive"
              size="icon"
              onClick={() => onRemove(index)}
              className="w-8 h-8 rounded-full backdrop-blur-sm"
            >
              <Icon name="X" size={16} />
            </Button>
          )}
        </div>

        {(status === 'uploading' || status === 'processing') && (
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-muted/50">
            <div
              className="h-full bg-gradient-to-r from-primary to-accent transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        )}
      </div>
      <div className="p-3">
        <div className="flex items-start justify-between gap-2 mb-2">
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-foreground truncate" title={file?.name}>
              {file?.name}
            </p>
            <p className="text-xs text-muted-foreground">
              {fileSizeInMB} MB • {file?.type?.split('/')?.[1]?.toUpperCase()}
            </p>
          </div>
          <span className={`text-xs font-medium px-2 py-1 rounded ${config?.bgColor}`} style={{ color: config?.color }}>
            {config?.label}
          </span>
        </div>

        {status === 'processing' && (
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <div className="status-indicator success" />
            <span>Analyzing for deepfake patterns...</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default ImagePreviewCard;