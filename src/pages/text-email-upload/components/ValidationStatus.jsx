import React from 'react';
import Icon from '../../../components/AppIcon';

const ValidationStatus = ({ 
  hasContent = false,
  hasFile = false,
  fileName = '',
  fileSize = '',
  contentLength = 0,
  isValid = false
}) => {
  const validationChecks = [
    {
      id: 'content',
      label: 'Content provided',
      status: hasContent || hasFile,
      icon: hasContent || hasFile ? 'CheckCircle2' : 'Circle',
      color: hasContent || hasFile ? 'var(--color-success)' : 'var(--color-muted-foreground)'
    },
    {
      id: 'length',
      label: 'Minimum length met',
      status: contentLength >= 10 || hasFile,
      icon: contentLength >= 10 || hasFile ? 'CheckCircle2' : 'Circle',
      color: contentLength >= 10 || hasFile ? 'var(--color-success)' : 'var(--color-muted-foreground)'
    },
    {
      id: 'format',
      label: 'Valid format',
      status: isValid,
      icon: isValid ? 'CheckCircle2' : 'Circle',
      color: isValid ? 'var(--color-success)' : 'var(--color-muted-foreground)'
    }
  ];

  const allValid = validationChecks?.every(check => check?.status);

  return (
    <div className="w-full bg-card border border-border rounded-lg shadow-sm p-4">
      <div className="flex items-start gap-3 mb-4">
        <div className={`flex items-center justify-center w-10 h-10 rounded-lg flex-shrink-0 ${
          allValid ? 'bg-success/10' : 'bg-muted'
        }`}>
          <Icon 
            name={allValid ? 'ShieldCheck' : 'Shield'} 
            size={20} 
            color={allValid ? 'var(--color-success)' : 'var(--color-muted-foreground)'} 
          />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-base font-semibold text-foreground mb-1">
            Validation Status
          </h3>
          <p className="text-sm text-muted-foreground">
            {allValid 
              ? 'Ready for analysis' 
              : 'Complete requirements to proceed'
            }
          </p>
        </div>
      </div>
      <div className="space-y-2 mb-4">
        {validationChecks?.map((check) => (
          <div key={check?.id} className="flex items-center gap-2">
            <Icon name={check?.icon} size={16} color={check?.color} />
            <span className={`text-sm ${
              check?.status ? 'text-foreground' : 'text-muted-foreground'
            }`}>
              {check?.label}
            </span>
          </div>
        ))}
      </div>
      {hasFile && fileName && (
        <div className="pt-4 border-t border-border">
          <div className="flex items-start gap-3">
            <div className="flex items-center justify-center w-8 h-8 bg-primary/10 rounded flex-shrink-0">
              <Icon name="File" size={16} color="var(--color-primary)" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground truncate">{fileName}</p>
              {fileSize && (
                <p className="text-xs text-muted-foreground">{fileSize}</p>
              )}
            </div>
          </div>
        </div>
      )}
      {contentLength > 0 && !hasFile && (
        <div className="pt-4 border-t border-border">
          <div className="flex items-center justify-between">
            <span className="text-xs text-muted-foreground">Content length</span>
            <span className="text-xs font-medium text-foreground font-data">
              {contentLength?.toLocaleString()} characters
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default ValidationStatus;