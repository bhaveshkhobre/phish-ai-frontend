import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';

const ScanHistoryTable = ({ scans, onSelectionChange, selectedScans }) => {
  const navigate = useNavigate();
  const [sortConfig, setSortConfig] = useState({ key: 'timestamp', direction: 'desc' });

  const getThreatLevelConfig = (level) => {
    switch (level) {
      case 'high':
        return {
          label: 'High Risk',
          color: 'var(--color-error)',
          bgColor: 'bg-error/10',
          textColor: 'text-error'
        };
      case 'medium':
        return {
          label: 'Medium Risk',
          color: 'var(--color-warning)',
          bgColor: 'bg-warning/10',
          textColor: 'text-warning'
        };
      case 'low':
        return {
          label: 'Low Risk',
          color: 'var(--color-accent)',
          bgColor: 'bg-accent/10',
          textColor: 'text-accent'
        };
      default:
        return {
          label: 'Safe',
          color: 'var(--color-success)',
          bgColor: 'bg-success/10',
          textColor: 'text-success'
        };
    }
  };

  const getContentTypeIcon = (type) => {
    switch (type) {
      case 'text':
        return 'FileText';
      case 'image':
        return 'Image';
      case 'video':
        return 'Video';
      default:
        return 'File';
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    
    return date?.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: date?.getFullYear() !== now?.getFullYear() ? 'numeric' : undefined 
    });
  };

  const handleSort = (key) => {
    setSortConfig({
      key,
      direction: sortConfig?.key === key && sortConfig?.direction === 'asc' ? 'desc' : 'asc'
    });
  };

  const sortedScans = [...scans]?.sort((a, b) => {
    const aValue = a?.[sortConfig?.key];
    const bValue = b?.[sortConfig?.key];

    if (sortConfig?.key === 'timestamp') {
      return sortConfig?.direction === 'asc' 
        ? new Date(aValue) - new Date(bValue)
        : new Date(bValue) - new Date(aValue);
    }

    if (sortConfig?.key === 'confidenceScore') {
      return sortConfig?.direction === 'asc' ? aValue - bValue : bValue - aValue;
    }

    if (typeof aValue === 'string') {
      return sortConfig?.direction === 'asc'
        ? aValue?.localeCompare(bValue)
        : bValue?.localeCompare(aValue);
    }

    return 0;
  });

  const handleSelectAll = (checked) => {
    if (checked) {
      onSelectionChange(scans?.map(scan => scan?.id));
    } else {
      onSelectionChange([]);
    }
  };

  const handleSelectScan = (scanId, checked) => {
    if (checked) {
      onSelectionChange([...selectedScans, scanId]);
    } else {
      onSelectionChange(selectedScans?.filter(id => id !== scanId));
    }
  };

  const handleRowClick = (scanId) => {
    navigate('/results-analysis', { state: { scanId } });
  };

  const SortableHeader = ({ label, sortKey }) => (
    <button
      onClick={() => handleSort(sortKey)}
      className="flex items-center gap-2 font-semibold text-muted-foreground hover:text-foreground transition-colors duration-200"
    >
      {label}
      <Icon
        name={sortConfig?.key === sortKey && sortConfig?.direction === 'asc' ? 'ChevronUp' : 'ChevronDown'}
        size={16}
        color={sortConfig?.key === sortKey ? 'var(--color-foreground)' : 'var(--color-muted-foreground)'}
      />
    </button>
  );

  return (
    <div className="bg-card border border-border rounded-lg shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted/30 border-b border-border">
            <tr>
              <th className="px-6 py-4 text-left w-12">
                <Checkbox
                  checked={selectedScans?.length === scans?.length && scans?.length > 0}
                  onChange={(e) => handleSelectAll(e?.target?.checked)}
                  indeterminate={selectedScans?.length > 0 && selectedScans?.length < scans?.length}
                />
              </th>
              <th className="px-6 py-4 text-left">
                <SortableHeader label="File Name" sortKey="fileName" />
              </th>
              <th className="px-6 py-4 text-left">
                <SortableHeader label="Type" sortKey="contentType" />
              </th>
              <th className="px-6 py-4 text-left">
                <SortableHeader label="Confidence" sortKey="confidenceScore" />
              </th>
              <th className="px-6 py-4 text-left">
                <SortableHeader label="Threat Level" sortKey="threatLevel" />
              </th>
              <th className="px-6 py-4 text-left">
                <SortableHeader label="Scanned" sortKey="timestamp" />
              </th>
              <th className="px-6 py-4 text-right">
                <span className="font-semibold text-muted-foreground">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {sortedScans?.map((scan) => {
              const threatConfig = getThreatLevelConfig(scan?.threatLevel);
              const isSelected = selectedScans?.includes(scan?.id);

              return (
                <tr
                  key={scan?.id}
                  className={`hover:bg-muted/20 transition-colors duration-200 cursor-pointer ${
                    isSelected ? 'bg-primary/5' : ''
                  }`}
                  onClick={() => handleRowClick(scan?.id)}
                >
                  <td className="px-6 py-4" onClick={(e) => e?.stopPropagation()}>
                    <Checkbox
                      checked={isSelected}
                      onChange={(e) => handleSelectScan(scan?.id, e?.target?.checked)}
                    />
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex items-center justify-center w-10 h-10 bg-accent/10 rounded-md flex-shrink-0">
                        <Icon
                          name={getContentTypeIcon(scan?.contentType)}
                          size={20}
                          color="var(--color-accent)"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-foreground truncate">
                          {scan?.fileName}
                        </p>
                        <p className="text-xs text-muted-foreground">{scan?.fileSize}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-foreground capitalize">
                      {scan?.contentType}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden max-w-[100px]">
                        <div
                          className="h-full bg-gradient-to-r from-primary to-accent transition-all duration-300"
                          style={{ width: `${scan?.confidenceScore}%` }}
                        />
                      </div>
                      <span className="text-sm font-medium text-foreground font-data">
                        {scan?.confidenceScore}%
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium ${threatConfig?.bgColor} ${threatConfig?.textColor}`}
                    >
                      <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: threatConfig?.color }} />
                      {threatConfig?.label}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-muted-foreground">
                      {formatDate(scan?.timestamp)}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right" onClick={(e) => e?.stopPropagation()}>
                    <Button
                      variant="ghost"
                      size="sm"
                      iconName="ExternalLink"
                      iconPosition="right"
                      onClick={() => handleRowClick(scan?.id)}
                    >
                      View
                    </Button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {scans?.length === 0 && (
        <div className="flex flex-col items-center justify-center py-16 px-4">
          <div className="flex items-center justify-center w-16 h-16 bg-muted rounded-full mb-4">
            <Icon name="Inbox" size={32} color="var(--color-muted-foreground)" />
          </div>
          <h3 className="text-lg font-semibold text-foreground mb-2">No scans found</h3>
          <p className="text-sm text-muted-foreground text-center mb-6">
            Start scanning content to see your history here
          </p>
          <Button
            variant="default"
            iconName="Plus"
            iconPosition="left"
            onClick={() => navigate('/text-email-upload')}
          >
            New Scan
          </Button>
        </div>
      )}
    </div>
  );
};

export default ScanHistoryTable;