import React, { useState } from 'react';
import Icon from '../AppIcon';

const ConfidenceScoreDisplay = ({ 
  score = 0, 
  threatLevel = 'unknown',
  details = {},
  showExpandedView = false 
}) => {
  const [isExpanded, setIsExpanded] = useState(showExpandedView);

  const getThreatConfig = () => {
    if (score >= 80) {
      return {
        level: 'High Risk',
        color: 'var(--color-error)',
        bgColor: 'bg-error/10',
        borderColor: 'border-error',
        icon: 'AlertTriangle',
        description: 'Strong indicators of malicious content detected'
      };
    } else if (score >= 50) {
      return {
        level: 'Medium Risk',
        color: 'var(--color-warning)',
        bgColor: 'bg-warning/10',
        borderColor: 'border-warning',
        icon: 'AlertCircle',
        description: 'Suspicious patterns identified, proceed with caution'
      };
    } else if (score >= 20) {
      return {
        level: 'Low Risk',
        color: 'var(--color-accent)',
        bgColor: 'bg-accent/10',
        borderColor: 'border-accent',
        icon: 'Info',
        description: 'Minor concerns detected, likely safe'
      };
    } else {
      return {
        level: 'Safe',
        color: 'var(--color-success)',
        bgColor: 'bg-success/10',
        borderColor: 'border-success',
        icon: 'ShieldCheck',
        description: 'No significant threats detected'
      };
    }
  };

  const config = getThreatConfig();
  const circumference = 2 * Math.PI * 54;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  const toggleExpanded = () => {
    setIsExpanded(!isExpanded);
  };

  return (
    <div className={`w-full bg-card border-2 ${config?.borderColor} rounded-lg shadow-md overflow-hidden`}>
      <div className="p-6">
        <div className="flex items-start gap-6">
          <div className="relative flex-shrink-0">
            <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 120 120">
              <circle
                cx="60"
                cy="60"
                r="54"
                stroke="var(--color-muted)"
                strokeWidth="8"
                fill="none"
              />
              <circle
                cx="60"
                cy="60"
                r="54"
                stroke={config?.color}
                strokeWidth="8"
                fill="none"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                className="transition-all duration-500 ease-out"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-3xl font-bold text-foreground font-data">
                {score}
              </span>
              <span className="text-xs text-muted-foreground">/ 100</span>
            </div>
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-3 mb-3">
              <div className={`flex items-center justify-center w-10 h-10 rounded-lg ${config?.bgColor}`}>
                <Icon name={config?.icon} size={20} color={config?.color} />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-foreground">
                  {config?.level}
                </h3>
                <p className="text-sm text-muted-foreground">
                  Confidence Score
                </p>
              </div>
            </div>

            <p className="text-sm text-foreground mb-4">
              {config?.description}
            </p>

            {Object.keys(details)?.length > 0 && (
              <button
                onClick={toggleExpanded}
                className="flex items-center gap-2 text-sm font-medium text-accent hover:text-accent/80 transition-colors duration-200"
              >
                <span>{isExpanded ? 'Hide Details' : 'View Details'}</span>
                <Icon 
                  name="ChevronDown" 
                  size={16} 
                  className={`transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`}
                />
              </button>
            )}
          </div>
        </div>
      </div>
      {isExpanded && Object.keys(details)?.length > 0 && (
        <div className="border-t border-border bg-muted/30 p-6 animate-slide-in">
          <h4 className="text-sm font-semibold text-foreground mb-4">
            Analysis Details
          </h4>
          <div className="space-y-3">
            {Object.entries(details)?.map(([key, value]) => (
              <div key={key} className="flex items-start justify-between gap-4">
                <span className="text-sm text-muted-foreground capitalize">
                  {key?.replace(/_/g, ' ')}
                </span>
                <span className="text-sm font-medium text-foreground text-right">
                  {typeof value === 'boolean' ? (value ? 'Yes' : 'No') : value}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ConfidenceScoreDisplay;