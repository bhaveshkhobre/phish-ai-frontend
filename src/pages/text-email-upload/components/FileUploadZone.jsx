import React, { useState, useRef } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const FileUploadZone = ({ 
  onFileSelect, 
  acceptedFormats = ['.txt', '.eml', '.msg'],
  maxFileSize = 10485760,
  disabled = false
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState('');
  const fileInputRef = useRef(null);

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes?.[i];
  };

  const validateFile = (file) => {
    setError('');

    const fileExtension = '.' + file?.name?.split('.')?.pop()?.toLowerCase();
    if (!acceptedFormats?.includes(fileExtension)) {
      setError(`Invalid file format. Accepted formats: ${acceptedFormats?.join(', ')}`);
      return false;
    }

    if (file?.size > maxFileSize) {
      setError(`File size exceeds ${formatFileSize(maxFileSize)} limit`);
      return false;
    }

    return true;
  };

  const handleFileSelect = (file) => {
    if (validateFile(file)) {
      onFileSelect(file);
    }
  };

  const handleDragEnter = (e) => {
    e?.preventDefault();
    e?.stopPropagation();
    if (!disabled) {
      setIsDragging(true);
    }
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

    if (disabled) return;

    const files = e?.dataTransfer?.files;
    if (files && files?.length > 0) {
      handleFileSelect(files?.[0]);
    }
  };

  const handleFileInputChange = (e) => {
    const files = e?.target?.files;
    if (files && files?.length > 0) {
      handleFileSelect(files?.[0]);
    }
  };

  const handleBrowseClick = () => {
    if (fileInputRef?.current && !disabled) {
      fileInputRef?.current?.click();
    }
  };

  return (
    <div className="w-full">
      <div
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        className={`relative border-2 border-dashed rounded-lg transition-all duration-200 ${
          disabled
            ? 'bg-muted/30 border-border cursor-not-allowed opacity-60'
            : isDragging
            ? 'border-primary bg-primary/5 shadow-md'
            : error
            ? 'border-error bg-error/5' :'border-border hover:border-accent hover:bg-accent/5 cursor-pointer'
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept={acceptedFormats?.join(',')}
          onChange={handleFileInputChange}
          disabled={disabled}
          className="hidden"
        />

        <div className="flex flex-col items-center justify-center px-6 py-12 text-center">
          <div className={`flex items-center justify-center w-16 h-16 rounded-full mb-4 transition-colors duration-200 ${
            isDragging
              ? 'bg-primary/20'
              : error
              ? 'bg-error/10' :'bg-accent/10'
          }`}>
            <Icon 
              name={isDragging ? 'Download' : error ? 'AlertCircle' : 'Upload'} 
              size={32} 
              color={isDragging ? 'var(--color-primary)' : error ? 'var(--color-error)' : 'var(--color-accent)'} 
            />
          </div>

          <h3 className="text-lg font-semibold text-foreground mb-2">
            {isDragging ? 'Drop file here' : 'Upload Email File'}
          </h3>

          <p className="text-sm text-muted-foreground mb-4">
            {isDragging 
              ? 'Release to upload' :'Drag and drop your file here, or click to browse'
            }
          </p>

          <Button
            variant="outline"
            size="default"
            onClick={handleBrowseClick}
            disabled={disabled}
            iconName="FolderOpen"
            iconPosition="left"
          >
            Browse Files
          </Button>

          <div className="mt-6 pt-6 border-t border-border w-full">
            <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-muted-foreground">
              <div className="flex items-center gap-1">
                <Icon name="FileType" size={14} />
                <span>Formats: {acceptedFormats?.join(', ')}</span>
              </div>
              <div className="flex items-center gap-1">
                <Icon name="HardDrive" size={14} />
                <span>Max size: {formatFileSize(maxFileSize)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      {error && (
        <div className="flex items-start gap-2 mt-3 p-3 bg-error/10 border border-error rounded-md">
          <Icon name="AlertCircle" size={16} color="var(--color-error)" className="flex-shrink-0 mt-0.5" />
          <p className="text-sm text-error">{error}</p>
        </div>
      )}
    </div>
  );
};

export default FileUploadZone;