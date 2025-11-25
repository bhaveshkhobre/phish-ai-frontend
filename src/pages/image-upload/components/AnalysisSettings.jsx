import React from 'react';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';
import Icon from '../../../components/AppIcon';

const AnalysisSettings = ({ settings, onSettingsChange, isExpanded, onToggleExpanded }) => {
  const sensitivityOptions = [
    { value: 'low', label: 'Low Sensitivity', description: 'Faster analysis, may miss subtle manipulations' },
    { value: 'medium', label: 'Medium Sensitivity', description: 'Balanced speed and accuracy' },
    { value: 'high', label: 'High Sensitivity', description: 'Thorough analysis, slower processing' }
  ];

  const comparisonOptions = [
    { value: 'none', label: 'No Comparison', description: 'Analyze images independently' },
    { value: 'batch', label: 'Batch Comparison', description: 'Compare all uploaded images' },
    { value: 'baseline', label: 'Baseline Comparison', description: 'Compare against reference image' }
  ];

  const handleSensitivityChange = (value) => {
    onSettingsChange({ ...settings, sensitivity: value });
  };

  const handleComparisonChange = (value) => {
    onSettingsChange({ ...settings, comparison: value });
  };

  const handleDetailedReportChange = (e) => {
    onSettingsChange({ ...settings, detailedReport: e?.target?.checked });
  };

  const handleMetadataAnalysisChange = (e) => {
    onSettingsChange({ ...settings, metadataAnalysis: e?.target?.checked });
  };

  return (
    <div className="w-full bg-card border border-border rounded-lg shadow-sm overflow-hidden">
      <button
        onClick={onToggleExpanded}
        className="w-full flex items-center justify-between p-4 hover:bg-muted/50 transition-colors duration-200"
      >
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 bg-secondary/10 rounded-lg">
            <Icon name="Settings" size={20} color="var(--color-secondary)" />
          </div>
          <div className="text-left">
            <h3 className="text-base font-semibold text-foreground">
              Analysis Settings
            </h3>
            <p className="text-xs text-muted-foreground">
              Configure detection parameters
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
        <div className="p-4 border-t border-border space-y-4 animate-slide-in">
          <Select
            label="Detection Sensitivity"
            description="Higher sensitivity increases accuracy but takes longer"
            options={sensitivityOptions}
            value={settings?.sensitivity}
            onChange={handleSensitivityChange}
          />

          <Select
            label="Comparison Mode"
            description="Choose how to compare uploaded images"
            options={comparisonOptions}
            value={settings?.comparison}
            onChange={handleComparisonChange}
          />

          <div className="space-y-3 pt-2">
            <Checkbox
              label="Generate Detailed Report"
              description="Include technical analysis and confidence breakdowns"
              checked={settings?.detailedReport}
              onChange={handleDetailedReportChange}
            />

            <Checkbox
              label="Analyze Image Metadata"
              description="Extract and analyze EXIF data for manipulation indicators"
              checked={settings?.metadataAnalysis}
              onChange={handleMetadataAnalysisChange}
            />
          </div>

          <div className="flex items-start gap-2 p-3 bg-accent/5 border border-accent/20 rounded-md">
            <Icon name="Lightbulb" size={16} color="var(--color-accent)" className="flex-shrink-0 mt-0.5" />
            <p className="text-xs text-muted-foreground">
              <strong className="text-foreground">Pro Tip:</strong> For social media images, use high sensitivity with metadata analysis enabled to detect common manipulation techniques.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default AnalysisSettings;