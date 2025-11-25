import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import ImagePreviewCard from './ImagePreviewCard';

const UploadQueue = ({ 
  files, 
  onRemoveFile, 
  onClearAll, 
  processingStatus,
  isProcessing 
}) => {
  const totalSize = files?.reduce((acc, file) => acc + file?.size, 0);
  const totalSizeInMB = (totalSize / (1024 * 1024))?.toFixed(2);

  const getEstimatedTime = () => {
    const baseTimePerImage = 15;
    const totalTime = files?.length * baseTimePerImage;
    
    if (totalTime < 60) {
      return `~${totalTime} seconds`;
    }
    const minutes = Math.ceil(totalTime / 60);
    return `~${minutes} minute${minutes > 1 ? 's' : ''}`;
  };

  if (files?.length === 0) {
    return null;
  }

  return (
    <div className="w-full bg-card border border-border rounded-lg shadow-sm overflow-hidden">
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 bg-primary/10 rounded-lg">
            <Icon name="Images" size={20} color="var(--color-primary)" />
          </div>
          <div>
            <h3 className="text-base font-semibold text-foreground">
              Upload Queue
            </h3>
            <p className="text-xs text-muted-foreground">
              {files?.length} image{files?.length !== 1 ? 's' : ''} • {totalSizeInMB} MB total
            </p>
          </div>
        </div>

        {!isProcessing && (
          <Button
            variant="ghost"
            size="sm"
            iconName="Trash2"
            iconPosition="left"
            onClick={onClearAll}
          >
            Clear All
          </Button>
        )}
      </div>
      <div className="p-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
          {files?.map((file, index) => (
            <ImagePreviewCard
              key={`${file?.name}-${index}`}
              file={file}
              preview={file?.preview}
              status={processingStatus?.[index] || 'pending'}
              progress={file?.progress || 0}
              onRemove={onRemoveFile}
              index={index}
            />
          ))}
        </div>

        {!isProcessing && (
          <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
            <div className="flex items-center gap-2">
              <Icon name="Clock" size={16} color="var(--color-muted-foreground)" />
              <span className="text-sm text-muted-foreground">
                Estimated processing time: <strong className="text-foreground">{getEstimatedTime()}</strong>
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default UploadQueue;