import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const AnalysisOptions = ({ onOptionsChange }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [options, setOptions] = useState({
    sensitivity: 'medium',
    focusAreas: {
      faceManipulation: true,
      audioSync: true,
      temporalConsistency: true,
      artifactDetection: true
    },
    detailedReport: true,
    frameByFrame: false
  });

  const sensitivityOptions = [
    { value: 'low', label: 'Low Sensitivity', description: 'Faster processing, fewer false positives' },
    { value: 'medium', label: 'Medium Sensitivity', description: 'Balanced accuracy and speed' },
    { value: 'high', label: 'High Sensitivity', description: 'Maximum accuracy, longer processing' }
  ];

  const handleSensitivityChange = (value) => {
    const updated = { ...options, sensitivity: value };
    setOptions(updated);
    onOptionsChange?.(updated);
  };

  const handleFocusAreaChange = (area, checked) => {
    const updated = {
      ...options,
      focusAreas: {
        ...options?.focusAreas,
        [area]: checked
      }
    };
    setOptions(updated);
    onOptionsChange?.(updated);
  };

  const handleOptionChange = (key, value) => {
    const updated = { ...options, [key]: value };
    setOptions(updated);
    onOptionsChange?.(updated);
  };

  const toggleExpanded = () => {
    setIsExpanded(!isExpanded);
  };

  return (
    <div className="w-full bg-card border border-border rounded-lg shadow-sm overflow-hidden">
      <button
        onClick={toggleExpanded}
        className="w-full flex items-center justify-between p-4 hover:bg-muted/30 transition-colors duration-200"
      >
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 bg-accent/10 rounded-lg">
            <Icon name="Sliders" size={20} color="var(--color-accent)" />
          </div>
          <div className="text-left">
            <h3 className="text-base font-semibold text-foreground">
              Analysis Options
            </h3>
            <p className="text-xs text-muted-foreground">
              Customize detection parameters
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
        <div className="p-6 border-t border-border space-y-6 animate-slide-in">
          <div>
            <Select
              label="Detection Sensitivity"
              description="Higher sensitivity increases accuracy but takes longer"
              options={sensitivityOptions}
              value={options?.sensitivity}
              onChange={handleSensitivityChange}
            />
          </div>

          <div>
            <h4 className="text-sm font-semibold text-foreground mb-3">
              Focus Areas
            </h4>
            <p className="text-xs text-muted-foreground mb-4">
              Select specific aspects to analyze in detail
            </p>
            <div className="space-y-3">
              <Checkbox
                label="Face Manipulation Detection"
                description="Analyze facial features for deepfake indicators"
                checked={options?.focusAreas?.faceManipulation}
                onChange={(e) => handleFocusAreaChange('faceManipulation', e?.target?.checked)}
              />
              <Checkbox
                label="Audio-Visual Synchronization"
                description="Check lip-sync and audio consistency"
                checked={options?.focusAreas?.audioSync}
                onChange={(e) => handleFocusAreaChange('audioSync', e?.target?.checked)}
              />
              <Checkbox
                label="Temporal Consistency"
                description="Analyze frame-to-frame transitions"
                checked={options?.focusAreas?.temporalConsistency}
                onChange={(e) => handleFocusAreaChange('temporalConsistency', e?.target?.checked)}
              />
              <Checkbox
                label="Artifact Detection"
                description="Identify compression and editing artifacts"
                checked={options?.focusAreas?.artifactDetection}
                onChange={(e) => handleFocusAreaChange('artifactDetection', e?.target?.checked)}
              />
            </div>
          </div>

          <div className="pt-4 border-t border-border">
            <h4 className="text-sm font-semibold text-foreground mb-3">
              Report Options
            </h4>
            <div className="space-y-3">
              <Checkbox
                label="Generate Detailed Report"
                description="Include comprehensive analysis breakdown"
                checked={options?.detailedReport}
                onChange={(e) => handleOptionChange('detailedReport', e?.target?.checked)}
              />
              <Checkbox
                label="Frame-by-Frame Analysis"
                description="Analyze individual frames (increases processing time)"
                checked={options?.frameByFrame}
                onChange={(e) => handleOptionChange('frameByFrame', e?.target?.checked)}
              />
            </div>
          </div>

          <div className="p-4 bg-accent/5 border border-accent/20 rounded-lg">
            <div className="flex items-start gap-3">
              <Icon name="Info" size={16} color="var(--color-accent)" className="flex-shrink-0 mt-0.5" />
              <p className="text-xs text-muted-foreground">
                Advanced options may significantly increase processing time. For quick scans, use default settings with medium sensitivity.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AnalysisOptions;