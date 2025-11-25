import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';

const ScanHistoryMobileCard = ({ scans, onSelectionChange, selectedScans }) => {
  const navigate = useNavigate();

  const getThreatLevelConfig = (level) => {
    switch (level) {
      case 'high':
        return {
          label: 'High Risk',
          color: 'var(--color-error)',
          bgColor: 'bg-error/10',
          textColor: 'text-error'
        };
      case 'medium':
        return {
          label: 'Medium Risk',
          color: 'var(--color-warning)',
          bgColor: 'bg-warning/10',
          textColor: 'text-warning'
        };
      case 'low':
        return {
          label: 'Low Risk',
          color: 'var(--color-accent)',
          bgColor: 'bg-accent/10',
          textColor: 'text-accent'
        };
      default:
        return {
          label: 'Safe',
          color: 'var(--color-success)',
          bgColor: 'bg-success/10',
          textColor: 'text-success'
        };
    }
  };

  const getContentTypeIcon = (type) => {
    switch (type) {
      case 'text':
        return 'FileText';
      case 'image':
        return 'Image';
      case 'video':
        return 'Video';
      default:
        return 'File';
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    
    return date?.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: date?.getFullYear() !== now?.getFullYear() ? 'numeric' : undefined 
    });
  };

  const handleSelectScan = (scanId, checked) => {
    if (checked) {
      onSelectionChange([...selectedScans, scanId]);
    } else {
      onSelectionChange(selectedScans?.filter(id => id !== scanId));
    }
  };

  const handleCardClick = (scanId) => {
    navigate('/results-analysis', { state: { scanId } });
  };

  return (
    <div className="space-y-4">
      {scans?.map((scan) => {
        const threatConfig = getThreatLevelConfig(scan?.threatLevel);
        const isSelected = selectedScans?.includes(scan?.id);

        return (
          <div
            key={scan?.id}
            className={`bg-card border-2 rounded-lg shadow-sm overflow-hidden transition-all duration-200 ${
              isSelected ? 'border-primary' : 'border-border'
            }`}
          >
            <div className="p-4">
              <div className="flex items-start gap-3 mb-4">
                <div onClick={(e) => e?.stopPropagation()}>
                  <Checkbox
                    checked={isSelected}
                    onChange={(e) => handleSelectScan(scan?.id, e?.target?.checked)}
                  />
                </div>
                <div className="flex items-center justify-center w-12 h-12 bg-accent/10 rounded-md flex-shrink-0">
                  <Icon
                    name={getContentTypeIcon(scan?.contentType)}
                    size={24}
                    color="var(--color-accent)"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-semibold text-foreground truncate mb-1">
                    {scan?.fileName}
                  </h3>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <span className="capitalize">{scan?.contentType}</span>
                    <span>•</span>
                    <span>{scan?.fileSize}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-3 mb-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">Confidence Score</span>
                  <span className="text-sm font-semibold text-foreground font-data">
                    {scan?.confidenceScore}%
                  </span>
                </div>
                <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-primary to-accent transition-all duration-300"
                    style={{ width: `${scan?.confidenceScore}%` }}
                  />
                </div>

                <div className="flex items-center justify-between pt-2">
                  <span className="text-xs text-muted-foreground">Threat Level</span>
                  <span
                    className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${threatConfig?.bgColor} ${threatConfig?.textColor}`}
                  >
                    <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: threatConfig?.color }} />
                    {threatConfig?.label}
                  </span>
                </div>

                <div className="flex items-center justify-between pt-1">
                  <span className="text-xs text-muted-foreground">Scanned</span>
                  <span className="text-xs text-foreground">
                    {formatDate(scan?.timestamp)}
                  </span>
                </div>
              </div>

              <Button
                variant="outline"
                size="sm"
                fullWidth
                iconName="ExternalLink"
                iconPosition="right"
                onClick={() => handleCardClick(scan?.id)}
              >
                View Details
              </Button>
            </div>
          </div>
        );
      })}
      {scans?.length === 0 && (
        <div className="flex flex-col items-center justify-center py-16 px-4 bg-card border border-border rounded-lg">
          <div className="flex items-center justify-center w-16 h-16 bg-muted rounded-full mb-4">
            <Icon name="Inbox" size={32} color="var(--color-muted-foreground)" />
          </div>
          <h3 className="text-lg font-semibold text-foreground mb-2">No scans found</h3>
          <p className="text-sm text-muted-foreground text-center mb-6">
            Start scanning content to see your history here
          </p>
          <Button
            variant="default"
            iconName="Plus"
            iconPosition="left"
            onClick={() => navigate('/text-email-upload')}
          >
            New Scan
          </Button>
        </div>
      )}
    </div>
  );
};

export default ScanHistoryMobileCard;