import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const ComparisonPanel = ({ currentScan = {}, previousScans = [] }) => {
  const [selectedScan, setSelectedScan] = useState(null);

  if (!previousScans || previousScans?.length === 0) {
    return null;
  }

  const calculateDifference = (current, previous) => {
    const diff = current - previous;
    return {
      value: Math.abs(diff),
      isIncrease: diff > 0,
      percentage: previous !== 0 ? ((diff / previous) * 100)?.toFixed(1) : 0
    };
  };

  const getTrendIcon = (isIncrease) => {
    return isIncrease ? 'TrendingUp' : 'TrendingDown';
  };

  const getTrendColor = (isIncrease) => {
    return isIncrease ? 'var(--color-error)' : 'var(--color-success)';
  };

  const handleCompare = (scan) => {
    setSelectedScan(selectedScan?.id === scan?.id ? null : scan);
  };

  return (
    <div className="w-full bg-card border border-border rounded-lg shadow-sm overflow-hidden">
      <div className="p-6 border-b border-border">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 bg-primary/10 rounded-lg">
            <Icon name="GitCompare" size={20} color="var(--color-primary)" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">
              Compare with Previous Scans
            </h3>
            <p className="text-sm text-muted-foreground">
              {previousScans?.length} previous {previousScans?.length === 1 ? 'scan' : 'scans'} available
            </p>
          </div>
        </div>
      </div>
      <div className="p-6">
        <div className="space-y-3 mb-6">
          {previousScans?.slice(0, 3)?.map((scan) => (
            <button
              key={scan?.id}
              onClick={() => handleCompare(scan)}
              className={`w-full flex items-center justify-between p-4 rounded-lg border-2 transition-all duration-200 ${
                selectedScan?.id === scan?.id
                  ? 'border-primary bg-primary/5' :'border-border hover:border-accent hover:bg-muted/50'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="flex items-center justify-center w-10 h-10 bg-muted rounded-lg">
                  <Icon name="FileText" size={20} color="var(--color-muted-foreground)" />
                </div>
                <div className="text-left">
                  <p className="text-sm font-medium text-foreground truncate max-w-[200px]">
                    {scan?.fileName}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {new Date(scan.scanDate)?.toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric'
                    })}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold text-foreground font-data">
                  {scan?.score}%
                </span>
                {selectedScan?.id === scan?.id && (
                  <Icon name="Check" size={16} color="var(--color-primary)" />
                )}
              </div>
            </button>
          ))}
        </div>

        {selectedScan && (
          <div className="p-4 bg-muted/50 rounded-lg border border-border animate-slide-in">
            <h4 className="text-sm font-semibold text-foreground mb-4">
              Comparison Results
            </h4>
            <div className="space-y-3">
              {(() => {
                const scoreDiff = calculateDifference(currentScan?.score || 0, selectedScan?.score);
                const detectionDiff = calculateDifference(
                  currentScan?.detectionsCount || 0,
                  selectedScan?.detectionsCount || 0
                );

                return (
                  <>
                    <div className="flex items-center justify-between p-3 bg-card rounded-md">
                      <span className="text-sm text-muted-foreground">Confidence Score</span>
                      <div className="flex items-center gap-2">
                        <Icon 
                          name={getTrendIcon(scoreDiff?.isIncrease)} 
                          size={16} 
                          color={getTrendColor(scoreDiff?.isIncrease)}
                        />
                        <span className="text-sm font-medium text-foreground font-data">
                          {scoreDiff?.isIncrease ? '+' : '-'}{scoreDiff?.value}%
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-card rounded-md">
                      <span className="text-sm text-muted-foreground">Detections Found</span>
                      <div className="flex items-center gap-2">
                        <Icon 
                          name={getTrendIcon(detectionDiff?.isIncrease)} 
                          size={16} 
                          color={getTrendColor(detectionDiff?.isIncrease)}
                        />
                        <span className="text-sm font-medium text-foreground font-data">
                          {detectionDiff?.isIncrease ? '+' : '-'}{detectionDiff?.value}
                        </span>
                      </div>
                    </div>
                  </>
                );
              })()}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ComparisonPanel;