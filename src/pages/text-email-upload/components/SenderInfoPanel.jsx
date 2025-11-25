import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';
import { Checkbox } from '../../../components/ui/Checkbox';

const SenderInfoPanel = ({ 
  senderEmail, 
  onSenderEmailChange,
  senderName,
  onSenderNameChange,
  includeHeaders,
  onIncludeHeadersChange,
  emailHeaders,
  onEmailHeadersChange
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const toggleExpanded = () => {
    setIsExpanded(!isExpanded);
  };

  return (
    <div className="w-full bg-card border border-border rounded-lg shadow-sm overflow-hidden">
      <button
        onClick={toggleExpanded}
        className="w-full flex items-center justify-between px-4 py-3 hover:bg-muted/30 transition-colors duration-200"
      >
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 bg-accent/10 rounded-lg">
            <Icon name="UserCircle" size={20} color="var(--color-accent)" />
          </div>
          <div className="text-left">
            <h3 className="text-base font-semibold text-foreground">
              Advanced Options
            </h3>
            <p className="text-xs text-muted-foreground">
              {isExpanded ? 'Hide additional details' : 'Add sender information for enhanced analysis'}
            </p>
          </div>
        </div>
        <Icon 
          name="ChevronDown" 
          size={20} 
          className={`transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`}
        />
      </button>
      {isExpanded && (
        <div className="px-4 pb-4 pt-2 border-t border-border animate-slide-in">
          <div className="space-y-4">
            <Input
              label="Sender Email Address"
              type="email"
              placeholder="sender@example.com"
              value={senderEmail}
              onChange={(e) => onSenderEmailChange(e?.target?.value)}
              description="Optional: Helps identify known malicious senders"
            />

            <Input
              label="Sender Name"
              type="text"
              placeholder="John Doe"
              value={senderName}
              onChange={(e) => onSenderNameChange(e?.target?.value)}
              description="Optional: Display name from email header"
            />

            <div className="pt-4 border-t border-border">
              <Checkbox
                label="Include Email Headers"
                description="Analyze technical headers for spoofing detection"
                checked={includeHeaders}
                onChange={(e) => onIncludeHeadersChange(e?.target?.checked)}
              />

              {includeHeaders && (
                <div className="mt-4 animate-slide-in">
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Email Headers
                  </label>
                  <textarea
                    value={emailHeaders}
                    onChange={(e) => onEmailHeadersChange(e?.target?.value)}
                    placeholder="Paste email headers here (Received, From, To, Subject, etc.)"
                    className="w-full min-h-[120px] px-3 py-2 bg-background border border-input rounded-md text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent resize-none"
                    style={{ fontFamily: 'var(--font-data)' }}
                  />
                  <p className="mt-2 text-xs text-muted-foreground">
                    Headers help detect email spoofing and routing anomalies
                  </p>
                </div>
              )}
            </div>

            <div className="flex items-start gap-2 p-3 bg-accent/5 border border-accent/20 rounded-md">
              <Icon name="Info" size={16} color="var(--color-accent)" className="flex-shrink-0 mt-0.5" />
              <p className="text-xs text-muted-foreground">
                Providing sender information and headers improves detection accuracy by up to 25%
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SenderInfoPanel;