import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const ActionButtons = ({ scanData = {} }) => {
  const navigate = useNavigate();
  const [isExporting, setIsExporting] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [showExportMenu, setShowExportMenu] = useState(false);

  const handleExport = (format) => {
    setIsExporting(true);
    setShowExportMenu(false);

    setTimeout(() => {
      console.log(`Exporting report as ${format}...`, scanData);
      setIsExporting(false);
    }, 1500);
  };

  const handleSaveToDashboard = () => {
    setIsSaving(true);

    setTimeout(() => {
      console.log('Saving to dashboard...', scanData);
      setIsSaving(false);
      navigate('/user-dashboard');
    }, 1000);
  };

  const handleNewScan = () => {
    navigate('/text-email-upload');
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Phish-AI Scan Results',
        text: `Threat Level: ${scanData?.threatLevel || 'Unknown'} - Confidence Score: ${scanData?.score || 0}%`,
        url: window.location?.href
      })?.catch(err => console.log('Error sharing:', err));
    } else {
      navigator.clipboard?.writeText(window.location?.href);
      alert('Link copied to clipboard!');
    }
  };

  const exportFormats = [
    { format: 'PDF', icon: 'FileText', description: 'Detailed PDF report' },
    { format: 'JSON', icon: 'Code', description: 'Raw data export' },
    { format: 'CSV', icon: 'Table', description: 'Spreadsheet format' }
  ];

  return (
    <div className="w-full bg-card border border-border rounded-lg shadow-sm p-6">
      <div className="flex flex-col gap-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <Button
            variant="default"
            size="lg"
            fullWidth
            onClick={handleNewScan}
            iconName="ScanLine"
            iconPosition="left"
          >
            Scan Another File
          </Button>

          <Button
            variant="outline"
            size="lg"
            fullWidth
            onClick={handleSaveToDashboard}
            loading={isSaving}
            iconName="Save"
            iconPosition="left"
          >
            Save to Dashboard
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="relative">
            <Button
              variant="secondary"
              size="lg"
              fullWidth
              onClick={() => setShowExportMenu(!showExportMenu)}
              loading={isExporting}
              iconName="Download"
              iconPosition="left"
            >
              Export Report
            </Button>

            {showExportMenu && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-popover border border-border rounded-lg shadow-lg overflow-hidden z-10 animate-slide-in">
                {exportFormats?.map((item) => (
                  <button
                    key={item?.format}
                    onClick={() => handleExport(item?.format)}
                    className="w-full flex items-start gap-3 px-4 py-3 hover:bg-muted transition-colors duration-200 border-b border-border last:border-b-0"
                  >
                    <div className="flex items-center justify-center w-8 h-8 bg-accent/10 rounded-md flex-shrink-0">
                      <Icon name={item?.icon} size={16} color="var(--color-accent)" />
                    </div>
                    <div className="flex-1 min-w-0 text-left">
                      <div className="text-sm font-medium text-foreground">
                        {item?.format}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {item?.description}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          <Button
            variant="ghost"
            size="lg"
            fullWidth
            onClick={handleShare}
            iconName="Share2"
            iconPosition="left"
          >
            Share Results
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ActionButtons;
