import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const DetectionDetails = ({ detections = [] }) => {
  const [expandedItems, setExpandedItems] = useState([]);

  const toggleExpanded = (id) => {
    setExpandedItems(prev => 
      prev?.includes(id) 
        ? prev?.filter(item => item !== id)
        : [...prev, id]
    );
  };

  const getSeverityConfig = (severity) => {
    switch (severity) {
      case 'critical':
        return {
          color: 'var(--color-error)',
          bgColor: 'bg-error/10',
          borderColor: 'border-error',
          icon: 'XCircle',
          label: 'Critical'
        };
      case 'high':
        return {
          color: 'var(--color-warning)',
          bgColor: 'bg-warning/10',
          borderColor: 'border-warning',
          icon: 'AlertTriangle',
          label: 'High'
        };
      case 'medium':
        return {
          color: 'var(--color-accent)',
          bgColor: 'bg-accent/10',
          borderColor: 'border-accent',
          icon: 'AlertCircle',
          label: 'Medium'
        };
      default:
        return {
          color: 'var(--color-muted-foreground)',
          bgColor: 'bg-muted',
          borderColor: 'border-border',
          icon: 'Info',
          label: 'Low'
        };
    }
  };

  if (!detections || detections?.length === 0) {
    return (
      <div className="w-full bg-card border border-border rounded-lg shadow-sm p-8 text-center">
        <div className="flex items-center justify-center w-16 h-16 bg-success/10 rounded-full mx-auto mb-4">
          <Icon name="CheckCircle2" size={32} color="var(--color-success)" />
        </div>
        <h3 className="text-lg font-semibold text-foreground mb-2">
          No Threats Detected
        </h3>
        <p className="text-sm text-muted-foreground">
          Our analysis found no suspicious patterns or malicious indicators in the scanned content.
        </p>
      </div>
    );
  }

  return (
    <div className="w-full bg-card border border-border rounded-lg shadow-sm overflow-hidden">
      <div className="p-6 border-b border-border">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 bg-primary/10 rounded-lg">
            <Icon name="Search" size={20} color="var(--color-primary)" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">
              Detection Details
            </h3>
            <p className="text-sm text-muted-foreground">
              {detections?.length} {detections?.length === 1 ? 'issue' : 'issues'} identified
            </p>
          </div>
        </div>
      </div>
      <div className="divide-y divide-border">
        {detections?.map((detection) => {
          const config = getSeverityConfig(detection?.severity);
          const isExpanded = expandedItems?.includes(detection?.id);

          return (
            <div key={detection?.id} className="p-6 hover:bg-muted/30 transition-colors duration-200">
              <div className="flex items-start gap-4">
                <div className={`flex items-center justify-center w-10 h-10 rounded-lg ${config?.bgColor} flex-shrink-0`}>
                  <Icon name={config?.icon} size={20} color={config?.color} />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div className="flex-1 min-w-0">
                      <h4 className="text-base font-semibold text-foreground mb-1">
                        {detection?.title}
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        {detection?.description}
                      </p>
                    </div>
                    <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium ${config?.bgColor} border ${config?.borderColor} flex-shrink-0`}>
                      <span style={{ color: config?.color }}>{config?.label}</span>
                    </span>
                  </div>

                  {detection?.evidence && (
                    <div className="mb-3 p-3 bg-muted rounded-md">
                      <div className="flex items-start gap-2 mb-2">
                        <Icon name="FileText" size={14} color="var(--color-muted-foreground)" className="flex-shrink-0 mt-0.5" />
                        <span className="text-xs font-medium text-muted-foreground">Evidence</span>
                      </div>
                      <p className="text-sm text-foreground font-data">
                        {detection?.evidence}
                      </p>
                    </div>
                  )}

                  {detection?.explanation && (
                    <button
                      onClick={() => toggleExpanded(detection?.id)}
                      className="flex items-center gap-2 text-sm font-medium text-accent hover:text-accent/80 transition-colors duration-200"
                    >
                      <span>{isExpanded ? 'Hide' : 'Show'} Technical Explanation</span>
                      <Icon 
                        name="ChevronDown" 
                        size={16} 
                        className={`transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`}
                      />
                    </button>
                  )}

                  {isExpanded && detection?.explanation && (
                    <div className="mt-3 p-4 bg-accent/5 border border-accent/20 rounded-lg animate-slide-in">
                      <div className="flex items-start gap-2 mb-2">
                        <Icon name="Brain" size={16} color="var(--color-accent)" className="flex-shrink-0 mt-0.5" />
                        <span className="text-xs font-semibold text-accent">AI Analysis</span>
                      </div>
                      <p className="text-sm text-foreground leading-relaxed">
                        {detection?.explanation}
                      </p>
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

export default DetectionDetails;