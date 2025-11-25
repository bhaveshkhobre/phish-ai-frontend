import React, { useState, useRef } from 'react';
import Icon from '../../../components/AppIcon';

import Button from '../../../components/ui/Button';

const VideoUploadZone = ({ onFilesSelected, acceptedFormats, maxFileSize, maxDuration }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [previewVideos, setPreviewVideos] = useState([]);
  const fileInputRef = useRef(null);

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes?.[i];
  };

  const validateFile = (file) => {
    const errors = [];
    
    if (!acceptedFormats?.includes(file?.type)) {
      errors?.push(`Invalid format. Accepted: ${acceptedFormats?.join(', ')}`);
    }
    
    if (file?.size > maxFileSize) {
      errors?.push(`File too large. Max size: ${formatFileSize(maxFileSize)}`);
    }
    
    return errors;
  };

  const handleFiles = (files) => {
    const fileArray = Array.from(files);
    const validFiles = [];
    const invalidFiles = [];

    fileArray?.forEach(file => {
      const errors = validateFile(file);
      if (errors?.length === 0) {
        const videoUrl = URL.createObjectURL(file);
        validFiles?.push({
          file,
          preview: videoUrl,
          name: file?.name,
          size: file?.size,
          type: file?.type,
          id: `${file?.name}-${Date.now()}-${Math.random()}`
        });
      } else {
        invalidFiles?.push({ file, errors });
      }
    });

    if (validFiles?.length > 0) {
      setPreviewVideos(prev => [...prev, ...validFiles]);
      onFilesSelected(validFiles);
    }

    if (invalidFiles?.length > 0) {
      alert(`${invalidFiles?.length} file(s) rejected:\n${invalidFiles?.map(f => `${f?.file?.name}: ${f?.errors?.join(', ')}`)?.join('\n')}`);
    }
  };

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

    const files = e?.dataTransfer?.files;
    if (files && files?.length > 0) {
      handleFiles(files);
    }
  };

  const handleFileInputChange = (e) => {
    const files = e?.target?.files;
    if (files && files?.length > 0) {
      handleFiles(files);
    }
  };

  const handleBrowseClick = () => {
    fileInputRef?.current?.click();
  };

  const removeVideo = (id) => {
    setPreviewVideos(prev => {
      const updated = prev?.filter(v => v?.id !== id);
      const video = prev?.find(v => v?.id === id);
      if (video) {
        URL.revokeObjectURL(video?.preview);
      }
      return updated;
    });
  };

  return (
    <div className="w-full space-y-6">
      <div
        onDragEnter={handleDragEnter}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`relative border-2 border-dashed rounded-lg transition-all duration-200 ${
          isDragging
            ? 'border-primary bg-primary/5 scale-[1.02]'
            : 'border-border bg-card hover:border-accent hover:bg-accent/5'
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept={acceptedFormats?.join(',')}
          multiple
          onChange={handleFileInputChange}
          className="hidden"
        />

        <div className="p-12 text-center">
          <div className="flex justify-center mb-6">
            <div className={`flex items-center justify-center w-20 h-20 rounded-full transition-colors duration-200 ${
              isDragging ? 'bg-primary/20' : 'bg-accent/10'
            }`}>
              <Icon 
                name="Video" 
                size={40} 
                color={isDragging ? 'var(--color-primary)' : 'var(--color-accent)'} 
              />
            </div>
          </div>

          <h3 className="text-xl font-semibold text-foreground mb-2">
            {isDragging ? 'Drop videos here' : 'Upload Video Files'}
          </h3>
          <p className="text-sm text-muted-foreground mb-6">
            Drag and drop your video files here, or click to browse
          </p>

          <Button
            variant="default"
            size="lg"
            onClick={handleBrowseClick}
            iconName="Upload"
            iconPosition="left"
          >
            Browse Files
          </Button>

          <div className="mt-8 pt-6 border-t border-border">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-left">
              <div className="flex items-start gap-3">
                <div className="flex items-center justify-center w-8 h-8 bg-success/10 rounded-md flex-shrink-0">
                  <Icon name="FileVideo" size={16} color="var(--color-success)" />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">Supported Formats</p>
                  <p className="text-xs text-muted-foreground">MP4, AVI, MOV, WebM</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="flex items-center justify-center w-8 h-8 bg-warning/10 rounded-md flex-shrink-0">
                  <Icon name="HardDrive" size={16} color="var(--color-warning)" />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">Max File Size</p>
                  <p className="text-xs text-muted-foreground">{formatFileSize(maxFileSize)}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="flex items-center justify-center w-8 h-8 bg-accent/10 rounded-md flex-shrink-0">
                  <Icon name="Clock" size={16} color="var(--color-accent)" />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">Max Duration</p>
                  <p className="text-xs text-muted-foreground">{maxDuration} minutes</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {previewVideos?.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="text-base font-semibold text-foreground">
              Selected Videos ({previewVideos?.length})
            </h4>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                previewVideos?.forEach(v => URL.revokeObjectURL(v?.preview));
                setPreviewVideos([]);
              }}
              iconName="Trash2"
              iconPosition="left"
            >
              Clear All
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {previewVideos?.map((video) => (
              <div
                key={video?.id}
                className="relative bg-card border border-border rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-200"
              >
                <div className="relative aspect-video bg-muted">
                  <video
                    src={video?.preview}
                    className="w-full h-full object-cover"
                   
                  />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                    <div className="flex items-center justify-center w-12 h-12 bg-white/90 rounded-full">
                      <Icon name="Play" size={24} color="var(--color-foreground)" />
                    </div>
                  </div>
                </div>

                <div className="p-4">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <p className="text-sm font-medium text-foreground truncate flex-1">
                      {video?.name}
                    </p>
                    <button
                      onClick={() => removeVideo(video?.id)}
                      className="flex-shrink-0 p-1 rounded-md hover:bg-error/10 transition-colors duration-200"
                      aria-label="Remove video"
                    >
                      <Icon name="X" size={16} color="var(--color-error)" />
                    </button>
                  </div>

                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Icon name="HardDrive" size={12} />
                    <span>{formatFileSize(video?.size)}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default VideoUploadZone;