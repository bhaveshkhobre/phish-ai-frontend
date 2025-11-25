import React from 'react';
import Icon from '../../../components/AppIcon';

const ScanMetadata = ({ metadata = {} }) => {
  const {
    fileName = 'Unknown',
    fileSize = 'N/A',
    fileType = 'N/A',
    scanDate = new Date()?.toISOString(),
    processingTime = 'N/A',
    scanId = 'N/A',
    analysisModel = 'Phish-AI v2.0',
    confidenceThreshold = 50
  } = metadata;

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date?.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const metadataItems = [
    {
      icon: 'File',
      label: 'File Name',
      value: fileName,
      color: 'var(--color-primary)'
    },
    {
      icon: 'HardDrive',
      label: 'File Size',
      value: fileSize,
      color: 'var(--color-accent)'
    },
    {
      icon: 'FileType',
      label: 'File Type',
      value: fileType,
      color: 'var(--color-secondary)'
    },
    {
      icon: 'Calendar',
      label: 'Scan Date',
      value: formatDate(scanDate),
      color: 'var(--color-primary)'
    },
    {
      icon: 'Clock',
      label: 'Processing Time',
      value: processingTime,
      color: 'var(--color-accent)'
    },
    {
      icon: 'Hash',
      label: 'Scan ID',
      value: scanId,
      color: 'var(--color-secondary)'
    },
    {
      icon: 'Cpu',
      label: 'Analysis Model',
      value: analysisModel,
      color: 'var(--color-primary)'
    },
    {
      icon: 'Gauge',
      label: 'Confidence Threshold',
      value: `${confidenceThreshold}%`,
      color: 'var(--color-accent)'
    }
  ];

  return (
    <div className="w-full bg-card border border-border rounded-lg shadow-sm overflow-hidden">
      <div className="p-6 border-b border-border">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 bg-primary/10 rounded-lg">
            <Icon name="Info" size={20} color="var(--color-primary)" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">
              Scan Information
            </h3>
            <p className="text-sm text-muted-foreground">
              Technical details and parameters
            </p>
          </div>
        </div>
      </div>
      <div className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {metadataItems?.map((item, index) => (
            <div key={index} className="flex items-start gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors duration-200">
              <div className="flex items-center justify-center w-8 h-8 bg-muted rounded-md flex-shrink-0">
                <Icon name={item?.icon} size={16} color={item?.color} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-muted-foreground mb-1">
                  {item?.label}
                </p>
                <p className="text-sm font-medium text-foreground truncate">
                  {item?.value}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ScanMetadata;