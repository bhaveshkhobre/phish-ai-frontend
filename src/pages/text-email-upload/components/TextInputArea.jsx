import React, { useState, useRef } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const TextInputArea = ({ 
  value, 
  onChange, 
  onClear,
  maxLength = 10000,
  placeholder = "Paste suspicious email or text content here for phishing analysis..."
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const textareaRef = useRef(null);

  const characterCount = value?.length || 0;
  const characterPercentage = (characterCount / maxLength) * 100;
  const isNearLimit = characterPercentage >= 80;
  const isAtLimit = characterPercentage >= 100;

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard?.readText();
      if (text) {
        const newValue = value + text;
        if (newValue?.length <= maxLength) {
          onChange({ target: { value: newValue } });
        }
      }
    } catch (err) {
      console.error('Failed to read clipboard:', err);
    }
  };

  const handleClear = () => {
    if (onClear) {
      onClear();
    }
    if (textareaRef?.current) {
      textareaRef?.current?.focus();
    }
  };

  return (
    <div className="w-full bg-card border border-border rounded-lg shadow-sm overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-muted/30">
        <div className="flex items-center gap-2">
          <Icon name="FileText" size={18} color="var(--color-primary)" />
          <span className="text-sm font-medium text-foreground">Text Content</span>
        </div>
        <div className="flex items-center gap-2">
          {characterCount > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={handleClear}
              iconName="X"
              iconPosition="left"
            >
              Clear
            </Button>
          )}
          <Button
            variant="outline"
            size="sm"
            onClick={handlePaste}
            iconName="Clipboard"
            iconPosition="left"
          >
            Paste
          </Button>
        </div>
      </div>
      <div className="relative">
        <textarea
          ref={textareaRef}
          value={value}
          onChange={onChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder={placeholder}
          maxLength={maxLength}
          className={`w-full min-h-[400px] px-4 py-3 bg-background text-foreground placeholder:text-muted-foreground resize-none focus:outline-none transition-colors duration-200 ${
            isFocused ? 'bg-background' : 'bg-muted/10'
          }`}
          style={{ fontFamily: 'var(--font-body)' }}
        />
        
        {characterCount === 0 && !isFocused && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="text-center">
              <Icon name="FileText" size={48} color="var(--color-muted-foreground)" className="mx-auto mb-3 opacity-30" />
              <p className="text-sm text-muted-foreground">Start typing or paste your content</p>
            </div>
          </div>
        )}
      </div>
      <div className="flex items-center justify-between px-4 py-3 border-t border-border bg-muted/30">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Icon 
              name={characterCount > 0 ? 'CheckCircle2' : 'Circle'} 
              size={16} 
              color={characterCount > 0 ? 'var(--color-success)' : 'var(--color-muted-foreground)'} 
            />
            <span className="text-xs text-muted-foreground">
              {characterCount > 0 ? 'Content ready' : 'No content'}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className={`text-xs font-data transition-colors duration-200 ${
            isAtLimit ? 'text-error' : isNearLimit ? 'text-warning' : 'text-muted-foreground'
          }`}>
            {characterCount?.toLocaleString()} / {maxLength?.toLocaleString()}
          </span>
          {isNearLimit && (
            <Icon 
              name={isAtLimit ? 'AlertCircle' : 'AlertTriangle'} 
              size={14} 
              color={isAtLimit ? 'var(--color-error)' : 'var(--color-warning)'} 
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default TextInputArea;