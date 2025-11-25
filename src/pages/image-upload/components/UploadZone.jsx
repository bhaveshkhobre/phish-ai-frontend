import React, { useRef, useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const UploadZone = ({ onFilesSelected, isProcessing, acceptedFormats }) => {
  const fileInputRef = useRef(null);
  const [isDragging, setIsDragging] = React.useState(false);

  const handleDragEnter = (e) => {
    e?.preventDefault();
    e?.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e?.preventDefault();
    e?.stopPropagation();
    setIsDragging(false);
  };

  const handleDragOver = (e) => {
    e?.preventDefault();
    e?.stopPropagation();
  };

  const handleDrop = (e) => {
    e?.preventDefault();
    e?.stopPropagation();
    setIsDragging(false);

    const files = Array.from(e?.dataTransfer?.files);
    const imageFiles = files?.filter(file => file?.type?.startsWith('image/'));
    
    if (imageFiles?.length > 0) {
      onFilesSelected(imageFiles);
    }
  };

  const handleFileInput = (e) => {
    const files = Array.from(e?.target?.files);
    if (files?.length > 0) {
      onFilesSelected(files);
    }
    e.target.value = '';
  };

  const handleClick = () => {
    if (!isProcessing) {
      fileInputRef?.current?.click();
    }
  };

  const handleCameraCapture = () => {
    if (!isProcessing && fileInputRef?.current) {
      fileInputRef?.current?.setAttribute('capture', 'environment');
      fileInputRef?.current?.click();
      fileInputRef?.current?.removeAttribute('capture');
    }
  };

  return (
    <div
      className={`relative border-2 border-dashed rounded-lg transition-all duration-200 ${
        isDragging
          ? 'border-primary bg-primary/5 scale-[1.02]'
          : 'border-border bg-card hover:border-accent hover:bg-accent/5'
      } ${isProcessing ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
      onDragEnter={handleDragEnter}
      onDragLeave={handleDragLeave}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
      onClick={handleClick}
    >
      <input
        ref={fileInputRef}
        type="file"
        accept={acceptedFormats}
        multiple
        onChange={handleFileInput}
        className="hidden"
        disabled={isProcessing}
      />
      <div className="flex flex-col items-center justify-center py-12 px-6 text-center">
        <div className={`flex items-center justify-center w-16 h-16 rounded-full mb-4 transition-colors duration-200 ${
          isDragging ? 'bg-primary text-primary-foreground' : 'bg-accent/10 text-accent'
        }`}>
          <Icon name={isDragging ? 'Download' : 'ImagePlus'} size={32} />
        </div>

        <h3 className="text-lg font-semibold text-foreground mb-2">
          {isDragging ? 'Drop images here' : 'Upload Images for Analysis'}
        </h3>

        <p className="text-sm text-muted-foreground mb-6 max-w-md">
          Drag and drop your images here, or click to browse. Supports JPG, PNG, GIF, and WebP formats.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <Button
            variant="default"
            size="lg"
            iconName="Upload"
            iconPosition="left"
            disabled={isProcessing}
            onClick={(e) => {
              e?.stopPropagation();
              handleClick();
            }}
          >
            Browse Files
          </Button>

          <Button
            variant="outline"
            size="lg"
            iconName="Camera"
            iconPosition="left"
            disabled={isProcessing}
            onClick={(e) => {
              e?.stopPropagation();
              handleCameraCapture();
            }}
            className="lg:hidden"
          >
            Take Photo
          </Button>
        </div>

        <div className="mt-6 pt-6 border-t border-border w-full max-w-md">
          <div className="flex items-start gap-3 text-left">
            <Icon name="Info" size={16} color="var(--color-accent)" className="flex-shrink-0 mt-0.5" />
            <div className="text-xs text-muted-foreground space-y-1">
              <p><strong>Maximum file size:</strong> 10 MB per image</p>
              <p><strong>Recommended:</strong> High-resolution images (1920x1080 or higher) for best results</p>
              <p><strong>Batch upload:</strong> Analyze up to 10 images simultaneously</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UploadZone;