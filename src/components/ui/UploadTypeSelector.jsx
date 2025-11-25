import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';

const UploadTypeSelector = () => {
  const location = useLocation();

  const uploadTypes = [
    {
      type: 'text',
      label: 'Text/Email',
      path: '/text-email-upload',
      icon: 'FileText',
      description: 'Analyze text content and emails',
      formats: 'TXT, EML, MSG'
    },
    {
      type: 'image',
      label: 'Image',
      path: '/image-upload',
      icon: 'Image',
      description: 'Detect deepfakes in images',
      formats: 'JPG, PNG, GIF, WEBP'
    },
    {
      type: 'video',
      label: 'Video',
      path: '/video-upload',
      icon: 'Video',
      description: 'Analyze video authenticity',
      formats: 'MP4, AVI, MOV, WEBM'
    }
  ];

  const isActive = (path) => location?.pathname === path;

  return (
    <div className="w-full bg-card border border-border rounded-lg shadow-sm p-6">
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-foreground mb-2">Select Content Type</h2>
        <p className="text-sm text-muted-foreground">
          Choose the type of content you want to analyze for security threats
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {uploadTypes?.map((type) => (
          <Link
            key={type?.type}
            to={type?.path}
            className={`group relative flex flex-col p-6 rounded-lg border-2 transition-all duration-200 ${
              isActive(type?.path)
                ? 'border-primary bg-primary/5 shadow-md'
                : 'border-border hover:border-accent hover:shadow-sm'
            }`}
          >
            <div className="flex items-start justify-between mb-4">
              <div className={`flex items-center justify-center w-12 h-12 rounded-lg transition-colors duration-200 ${
                isActive(type?.path)
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-accent/10 text-accent group-hover:bg-accent group-hover:text-accent-foreground'
              }`}>
                <Icon name={type?.icon} size={24} />
              </div>
              {isActive(type?.path) && (
                <div className="flex items-center justify-center w-6 h-6 bg-success rounded-full">
                  <Icon name="Check" size={14} color="var(--color-success-foreground)" />
                </div>
              )}
            </div>

            <h3 className="text-lg font-semibold text-foreground mb-2">
              {type?.label}
            </h3>
            <p className="text-sm text-muted-foreground mb-3">
              {type?.description}
            </p>
            <div className="mt-auto pt-3 border-t border-border">
              <div className="flex items-center gap-2">
                <Icon name="FileType" size={14} color="var(--color-muted-foreground)" />
                <span className="text-xs text-muted-foreground font-data">
                  {type?.formats}
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default UploadTypeSelector;