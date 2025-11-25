import React, { useState } from 'react';
import Select from './Select';
import Input from './Input';
import Button from './Button';
import Icon from '../AppIcon';

const ScanHistoryFilter = ({ onFilterChange, onClearFilters }) => {
  const [filters, setFilters] = useState({
    threatLevel: '',
    contentType: '',
    dateRange: '',
    searchQuery: ''
  });

  const [isExpanded, setIsExpanded] = useState(false);

  const threatLevelOptions = [
    { value: '', label: 'All Threat Levels' },
    { value: 'high', label: 'High Risk' },
    { value: 'medium', label: 'Medium Risk' },
    { value: 'low', label: 'Low Risk' },
    { value: 'safe', label: 'Safe' }
  ];

  const contentTypeOptions = [
    { value: '', label: 'All Content Types' },
    { value: 'text', label: 'Text/Email' },
    { value: 'image', label: 'Image' },
    { value: 'video', label: 'Video' }
  ];

  const dateRangeOptions = [
    { value: '', label: 'All Time' },
    { value: 'today', label: 'Today' },
    { value: 'week', label: 'Last 7 Days' },
    { value: 'month', label: 'Last 30 Days' },
    { value: 'quarter', label: 'Last 3 Months' },
    { value: 'year', label: 'Last Year' }
  ];

  const handleFilterChange = (key, value) => {
    const updatedFilters = { ...filters, [key]: value };
    setFilters(updatedFilters);
    if (onFilterChange) {
      onFilterChange(updatedFilters);
    }
  };

  const handleClearFilters = () => {
    const clearedFilters = {
      threatLevel: '',
      contentType: '',
      dateRange: '',
      searchQuery: ''
    };
    setFilters(clearedFilters);
    if (onClearFilters) {
      onClearFilters();
    }
    if (onFilterChange) {
      onFilterChange(clearedFilters);
    }
  };

  const hasActiveFilters = Object.values(filters)?.some(value => value !== '');

  const toggleExpanded = () => {
    setIsExpanded(!isExpanded);
  };

  return (
    <div className="w-full bg-card border border-border rounded-lg shadow-sm overflow-hidden">
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 bg-primary/10 rounded-lg">
            <Icon name="Filter" size={20} color="var(--color-primary)" />
          </div>
          <div>
            <h3 className="text-base font-semibold text-foreground">
              Filter Scans
            </h3>
            <p className="text-xs text-muted-foreground">
              {hasActiveFilters ? 'Active filters applied' : 'No filters applied'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {hasActiveFilters && (
            <Button
              variant="ghost"
              size="sm"
              onClick={handleClearFilters}
              iconName="X"
              iconPosition="left"
            >
              Clear
            </Button>
          )}
          <button
            onClick={toggleExpanded}
            className="lg:hidden p-2 rounded-md hover:bg-muted transition-colors duration-200"
            aria-label="Toggle filters"
          >
            <Icon 
              name="ChevronDown" 
              size={20} 
              className={`transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`}
            />
          </button>
        </div>
      </div>
      <div className={`p-4 ${isExpanded ? 'block' : 'hidden'} lg:block`}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
          <Select
            label="Threat Level"
            options={threatLevelOptions}
            value={filters?.threatLevel}
            onChange={(value) => handleFilterChange('threatLevel', value)}
            placeholder="Select threat level"
          />

          <Select
            label="Content Type"
            options={contentTypeOptions}
            value={filters?.contentType}
            onChange={(value) => handleFilterChange('contentType', value)}
            placeholder="Select content type"
          />

          <Select
            label="Date Range"
            options={dateRangeOptions}
            value={filters?.dateRange}
            onChange={(value) => handleFilterChange('dateRange', value)}
            placeholder="Select date range"
          />

          <Input
            label="Search"
            type="search"
            placeholder="Search by filename..."
            value={filters?.searchQuery}
            onChange={(e) => handleFilterChange('searchQuery', e?.target?.value)}
          />
        </div>

        {hasActiveFilters && (
          <div className="flex flex-wrap gap-2 pt-4 border-t border-border">
            <span className="text-xs text-muted-foreground">Active filters:</span>
            {filters?.threatLevel && (
              <span className="inline-flex items-center gap-1 px-2 py-1 bg-primary/10 text-primary text-xs rounded-md">
                Threat: {threatLevelOptions?.find(opt => opt?.value === filters?.threatLevel)?.label}
                <button
                  onClick={() => handleFilterChange('threatLevel', '')}
                  className="hover:bg-primary/20 rounded-sm p-0.5 transition-colors duration-200"
                >
                  <Icon name="X" size={12} />
                </button>
              </span>
            )}
            {filters?.contentType && (
              <span className="inline-flex items-center gap-1 px-2 py-1 bg-accent/10 text-accent text-xs rounded-md">
                Type: {contentTypeOptions?.find(opt => opt?.value === filters?.contentType)?.label}
                <button
                  onClick={() => handleFilterChange('contentType', '')}
                  className="hover:bg-accent/20 rounded-sm p-0.5 transition-colors duration-200"
                >
                  <Icon name="X" size={12} />
                </button>
              </span>
            )}
            {filters?.dateRange && (
              <span className="inline-flex items-center gap-1 px-2 py-1 bg-secondary/10 text-secondary text-xs rounded-md">
                Date: {dateRangeOptions?.find(opt => opt?.value === filters?.dateRange)?.label}
                <button
                  onClick={() => handleFilterChange('dateRange', '')}
                  className="hover:bg-secondary/20 rounded-sm p-0.5 transition-colors duration-200"
                >
                  <Icon name="X" size={12} />
                </button>
              </span>
            )}
            {filters?.searchQuery && (
              <span className="inline-flex items-center gap-1 px-2 py-1 bg-muted text-foreground text-xs rounded-md">
                Search: "{filters?.searchQuery}"
                <button
                  onClick={() => handleFilterChange('searchQuery', '')}
                  className="hover:bg-muted-foreground/20 rounded-sm p-0.5 transition-colors duration-200"
                >
                  <Icon name="X" size={12} />
                </button>
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ScanHistoryFilter;