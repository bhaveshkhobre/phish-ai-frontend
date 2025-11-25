import React from 'react';
import Icon from '../../../components/AppIcon';

const ThreatLevelIndicator = ({ score = 0, threatLevel = 'unknown' }) => {
  const getThreatConfig = () => {
    if (score >= 80) {
      return {
        level: 'High Risk',
        color: 'var(--color-error)',
        bgColor: 'bg-error/10',
        borderColor: 'border-error',
        icon: 'AlertTriangle',
        description: 'Strong indicators of malicious content detected',
        recommendation: 'Do not interact with this content. Delete immediately and report to security team.'
      };
    } else if (score >= 50) {
      return {
        level: 'Medium Risk',
        color: 'var(--color-warning)',
        bgColor: 'bg-warning/10',
        borderColor: 'border-warning',
        icon: 'AlertCircle',
        description: 'Suspicious patterns identified, proceed with caution',
        recommendation: 'Verify sender authenticity before taking any action. Avoid clicking links or downloading attachments.'
      };
    } else if (score >= 20) {
      return {
        level: 'Low Risk',
        color: 'var(--color-accent)',
        bgColor: 'bg-accent/10',
        borderColor: 'border-accent',
        icon: 'Info',
        description: 'Minor concerns detected, likely safe',
        recommendation: 'Content appears mostly legitimate but exercise standard caution with sensitive information.'
      };
    } else {
      return {
        level: 'Safe',
        color: 'var(--color-success)',
        bgColor: 'bg-success/10',
        borderColor: 'border-success',
        icon: 'ShieldCheck',
        description: 'No significant threats detected',
        recommendation: 'Content appears legitimate. Standard security practices still apply.'
      };
    }
  };

  const config = getThreatConfig();

  return (
    <div className={`w-full bg-card border-2 ${config?.borderColor} rounded-lg shadow-md p-6`}>
      <div className="flex items-start gap-4 mb-6">
        <div className={`flex items-center justify-center w-16 h-16 rounded-xl ${config?.bgColor} flex-shrink-0`}>
          <Icon name={config?.icon} size={32} color={config?.color} />
        </div>
        <div className="flex-1 min-w-0">
          <h2 className="text-2xl font-bold text-foreground mb-2">
            {config?.level}
          </h2>
          <p className="text-base text-muted-foreground">
            {config?.description}
          </p>
        </div>
      </div>
      <div className={`p-4 rounded-lg ${config?.bgColor} border ${config?.borderColor}`}>
        <div className="flex items-start gap-3">
          <Icon name="Lightbulb" size={20} color={config?.color} className="flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="text-sm font-semibold text-foreground mb-1">
              Recommendation
            </h3>
            <p className="text-sm text-foreground">
              {config?.recommendation}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ThreatLevelIndicator;