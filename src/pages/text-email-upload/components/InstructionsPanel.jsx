import React from 'react';
import Icon from '../../../components/AppIcon';

const InstructionsPanel = () => {
  const instructions = [
    {
      icon: 'FileText',
      title: 'Paste Text Content',
      description: 'Copy and paste suspicious email or text messages directly into the text area'
    },
    {
      icon: 'Upload',
      title: 'Upload Email Files',
      description: 'Drag and drop or browse to upload .eml, .msg, or .txt files'
    },
    {
      icon: 'UserCircle',
      title: 'Add Sender Details',
      description: 'Optionally include sender information and email headers for enhanced analysis'
    },
    {
      icon: 'Scan',
      title: 'Analyze Content',
      description: 'Click analyze to detect phishing attempts, malicious links, and suspicious patterns'
    }
  ];

  const supportedFormats = [
    { format: 'Plain Text', extension: '.txt', icon: 'FileText' },
    { format: 'Email Message', extension: '.eml', icon: 'Mail' },
    { format: 'Outlook Message', extension: '.msg', icon: 'Mail' }
  ];

  return (
    <div className="w-full bg-card border border-border rounded-lg shadow-sm overflow-hidden">
      <div className="px-4 py-3 border-b border-border bg-primary/5">
        <div className="flex items-center gap-2">
          <Icon name="Info" size={18} color="var(--color-primary)" />
          <h3 className="text-base font-semibold text-foreground">How It Works</h3>
        </div>
      </div>
      <div className="p-4">
        <div className="space-y-4 mb-6">
          {instructions?.map((instruction, index) => (
            <div key={index} className="flex items-start gap-3">
              <div className="flex items-center justify-center w-8 h-8 bg-accent/10 rounded-lg flex-shrink-0">
                <Icon name={instruction?.icon} size={16} color="var(--color-accent)" />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-semibold text-foreground mb-1">
                  {instruction?.title}
                </h4>
                <p className="text-xs text-muted-foreground">
                  {instruction?.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="pt-4 border-t border-border">
          <h4 className="text-sm font-semibold text-foreground mb-3">
            Supported Formats
          </h4>
          <div className="space-y-2">
            {supportedFormats?.map((format, index) => (
              <div key={index} className="flex items-center justify-between p-2 bg-muted/30 rounded-md">
                <div className="flex items-center gap-2">
                  <Icon name={format?.icon} size={14} color="var(--color-muted-foreground)" />
                  <span className="text-xs text-foreground">{format?.format}</span>
                </div>
                <span className="text-xs font-data text-muted-foreground">{format?.extension}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-4 p-3 bg-warning/5 border border-warning/20 rounded-md">
          <div className="flex items-start gap-2">
            <Icon name="AlertTriangle" size={14} color="var(--color-warning)" className="flex-shrink-0 mt-0.5" />
            <p className="text-xs text-muted-foreground">
              Maximum file size: 10 MB. Content must be at least 10 characters for analysis.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InstructionsPanel;