import React from 'react';
import Icon from '../../../components/AppIcon';

const DashboardStats = ({ stats }) => {
  const statCards = [
    {
      id: 'total_scans',
      label: 'Total Scans',
      value: stats?.totalScans,
      icon: 'Scan',
      color: 'var(--color-primary)',
      bgColor: 'bg-primary/10',
      trend: stats?.scansTrend,
      trendLabel: 'vs last month'
    },
    {
      id: 'threats_detected',
      label: 'Threats Detected',
      value: stats?.threatsDetected,
      icon: 'AlertTriangle',
      color: 'var(--color-error)',
      bgColor: 'bg-error/10',
      trend: stats?.threatsTrend,
      trendLabel: 'vs last month'
    },
    {
      id: 'safe_content',
      label: 'Safe Content',
      value: stats?.safeContent,
      icon: 'ShieldCheck',
      color: 'var(--color-success)',
      bgColor: 'bg-success/10',
      trend: stats?.safeTrend,
      trendLabel: 'vs last month'
    },
    {
      id: 'avg_confidence',
      label: 'Avg Confidence',
      value: `${stats?.avgConfidence}%`,
      icon: 'TrendingUp',
      color: 'var(--color-accent)',
      bgColor: 'bg-accent/10',
      trend: stats?.confidenceTrend,
      trendLabel: 'vs last month'
    }
  ];

  const getTrendIcon = (trend) => {
    if (trend > 0) return 'TrendingUp';
    if (trend < 0) return 'TrendingDown';
    return 'Minus';
  };

  const getTrendColor = (trend, isPositive = true) => {
    if (trend === 0) return 'var(--color-muted-foreground)';
    if (isPositive) {
      return trend > 0 ? 'var(--color-success)' : 'var(--color-error)';
    }
    return trend > 0 ? 'var(--color-error)' : 'var(--color-success)';
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {statCards?.map((stat) => (
        <div
          key={stat?.id}
          className="bg-card border border-border rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow duration-200"
        >
          <div className="flex items-start justify-between mb-4">
            <div className={`flex items-center justify-center w-12 h-12 rounded-lg ${stat?.bgColor}`}>
              <Icon name={stat?.icon} size={24} color={stat?.color} />
            </div>
            <div className="flex items-center gap-1">
              <Icon
                name={getTrendIcon(stat?.trend)}
                size={16}
                color={getTrendColor(stat?.trend, stat?.id !== 'threats_detected')}
              />
              <span
                className="text-xs font-medium font-data"
                style={{ color: getTrendColor(stat?.trend, stat?.id !== 'threats_detected') }}
              >
                {Math.abs(stat?.trend)}%
              </span>
            </div>
          </div>

          <div className="space-y-1">
            <h3 className="text-3xl font-bold text-foreground font-data">
              {stat?.value}
            </h3>
            <p className="text-sm text-muted-foreground">{stat?.label}</p>
            <p className="text-xs text-muted-foreground">{stat?.trendLabel}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default DashboardStats;